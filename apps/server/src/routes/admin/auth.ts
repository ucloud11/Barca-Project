import { Hono } from 'hono';
import { setCookie, getCookie } from 'hono/cookie';
import { db } from '../../db';
import { admins } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { ok, fail } from '../../lib/response';
import { comparePassword, signToken, verifyToken } from '../../lib/auth';

export const authRoutes = new Hono();

// 登录
authRoutes.post('/login', async (c) => {
  const { username, password } = await c.req.json();

  if (!username || !password) {
    return fail(c, 400, 'BAD_REQUEST', '用户名和密码不能为空');
  }

  const admin = db.select().from(admins).where(eq(admins.username, username)).get();

  if (!admin) {
    return fail(c, 401, 'UNAUTHORIZED', '用户名或密码错误');
  }

  if (!comparePassword(password, admin.passwordHash)) {
    return fail(c, 401, 'UNAUTHORIZED', '用户名或密码错误');
  }

  // 签发 JWT
  const token = signToken({ id: admin.id, username: admin.username });

  // 设置 httpOnly cookie
  setCookie(c, 'token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7天
    path: '/',
    domain: 'localhost',
  });

  return ok(c, {
    id: admin.id,
    username: admin.username,
    displayName: admin.displayName,
  });
});

// 获取当前用户信息
authRoutes.get('/me', async (c) => {
  // 使用 getCookie 获取 token
  const token = getCookie(c, 'token');
  
  if (!token) {
    return fail(c, 401, 'UNAUTHORIZED', '未登录');
  }

  const payload = verifyToken(token);
  if (!payload) {
    return fail(c, 401, 'UNAUTHORIZED', 'Token 无效');
  }

  const admin = db.select().from(admins).where(eq(admins.id, payload.id)).get();
  if (!admin) {
    return fail(c, 401, 'UNAUTHORIZED', '用户不存在');
  }

  return ok(c, {
    id: admin.id,
    username: admin.username,
    displayName: admin.displayName,
  });
});

// 登出
authRoutes.post('/logout', (c) => {
  setCookie(c, 'token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
    domain: 'localhost',
  });
  return ok(c, { message: '已登出' });
});