import type { Context, Next } from 'hono';
import { getCookie } from 'hono/cookie';
import { verifyToken } from '../lib/auth';
import { fail } from '../lib/response';

export async function authMiddleware(c: Context, next: Next) {
  // 使用 getCookie 获取 token
  const token = getCookie(c, 'token');
  
  if (!token) {
    return fail(c, 401, 'UNAUTHORIZED', '请先登录');
  }

  const payload = verifyToken(token);
  if (!payload) {
    return fail(c, 401, 'UNAUTHORIZED', 'Token 无效或已过期');
  }

  // 将用户信息存入 context
  c.set('user', payload);
  await next();
}