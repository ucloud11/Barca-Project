import { Hono } from 'hono';
import { eq } from 'drizzle-orm';
import { db } from '../../db';
import { players, news, trophies, matches ,playerStats,careerEntries} from '../../db/schema';
import { ok, fail } from '../../lib/response';
import { authMiddleware } from '../../middleware/auth';

export const crudRoutes = new Hono();

// 所有 CRUD 路由都需要鉴权
crudRoutes.use('/*', authMiddleware);

// ============ 球员管理 ============
crudRoutes.get('/players', (c) => {
  return ok(c, db.select().from(players).all());
});

crudRoutes.get('/players/:id', (c) => {
  const id = c.req.param('id');
  const item = db.select().from(players).where(eq(players.id, id)).get();
  if (!item) return fail(c, 404, 'NOT_FOUND', '球员不存在');
  return ok(c, item);
});

crudRoutes.post('/players', async (c) => {
  const data = await c.req.json();
  try {
    db.insert(players).values(data).run();
    return ok(c, { message: '创建成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '创建失败');
  }
});

crudRoutes.put('/players/:id', async (c) => {
  const id = c.req.param('id');
  const data = await c.req.json();
  try {
    db.update(players).set(data).where(eq(players.id, id)).run();
    return ok(c, { message: '更新成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '更新失败');
  }
});

crudRoutes.delete('/players/:id', (c) => {
  const id = c.req.param('id');
  try {
    db.delete(players).where(eq(players.id, id)).run();
    return ok(c, { message: '删除成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '删除失败');
  }
});

// ============ 新闻管理 ============
crudRoutes.get('/news', (c) => {
  return ok(c, db.select().from(news).all());
});

crudRoutes.post('/news', async (c) => {
  const data = await c.req.json();
  try {
    db.insert(news).values(data).run();
    return ok(c, { message: '创建成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '创建失败');
  }
});

crudRoutes.put('/news/:id', async (c) => {
  const id = c.req.param('id');
  const data = await c.req.json();
  try {
    db.update(news).set(data).where(eq(news.id, id)).run();
    return ok(c, { message: '更新成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '更新失败');
  }
});

crudRoutes.delete('/news/:id', (c) => {
  const id = c.req.param('id');
  try {
    db.delete(news).where(eq(news.id, id)).run();
    return ok(c, { message: '删除成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '删除失败');
  }
});

// ============ 奖杯管理 ============
crudRoutes.get('/trophies', (c) => {
  return ok(c, db.select().from(trophies).all());
});

crudRoutes.post('/trophies', async (c) => {
  const data = await c.req.json();
  try {
    db.insert(trophies).values(data).run();
    return ok(c, { message: '创建成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '创建失败');
  }
});

crudRoutes.put('/trophies/:id', async (c) => {
  const id = c.req.param('id');
  const data = await c.req.json();
  try {
    db.update(trophies).set(data).where(eq(trophies.id, id)).run();
    return ok(c, { message: '更新成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '更新失败');
  }
});

crudRoutes.delete('/trophies/:id', (c) => {
  const id = c.req.param('id');
  try {
    db.delete(trophies).where(eq(trophies.id, id)).run();
    return ok(c, { message: '删除成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '删除失败');
  }
});

// ============ 比赛管理 ============
crudRoutes.get('/matches', (c) => {
  return ok(c, db.select().from(matches).all());
});

crudRoutes.post('/matches', async (c) => {
  const data = await c.req.json();
  try {
    db.insert(matches).values(data).run();
    return ok(c, { message: '创建成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '创建失败');
  }
});

crudRoutes.put('/matches/:id', async (c) => {
  const id = c.req.param('id');
  const data = await c.req.json();
  try {
    db.update(matches).set(data).where(eq(matches.id, id)).run();
    return ok(c, { message: '更新成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '更新失败');
  }
});

crudRoutes.delete('/matches/:id', (c) => {
  const id = c.req.param('id');
  try {
    db.delete(matches).where(eq(matches.id, id)).run();
    return ok(c, { message: '删除成功' });
  } catch (error) {
    return fail(c, 500, 'DB_ERROR', '删除失败');
  }
});

// ============ 球员赛季数据管理 ============
crudRoutes.get('/players/:playerId/stats', (c) => {
  const playerId = c.req.param('playerId');
  return ok(c, db.select().from(playerStats).where(eq(playerStats.playerId, playerId)).all());
});

crudRoutes.post('/players/:playerId/stats', async (c) => {
  const playerId = c.req.param('playerId');
  const data = await c.req.json();
  try {
    db.insert(playerStats).values({ ...data, playerId }).run();
    return ok(c, { message: '添加成功' });
  } catch {
    return fail(c, 500, 'DB_ERROR', '添加失败');
  }
});

crudRoutes.put('/players/stats/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const data = await c.req.json();
  try {
    db.update(playerStats).set(data).where(eq(playerStats.id, id)).run();
    return ok(c, { message: '更新成功' });
  } catch {
    return fail(c, 500, 'DB_ERROR', '更新失败');
  }
});

crudRoutes.delete('/players/stats/:id', (c) => {
  const id = Number(c.req.param('id'));
  try {
    db.delete(playerStats).where(eq(playerStats.id, id)).run();
    return ok(c, { message: '删除成功' });
  } catch {
    return fail(c, 500, 'DB_ERROR', '删除失败');
  }
});

// ============ 球员职业生涯管理 ============
crudRoutes.get('/players/:playerId/career', (c) => {
  const playerId = c.req.param('playerId');
  return ok(c, db.select().from(careerEntries).where(eq(careerEntries.playerId, playerId)).orderBy(careerEntries.sortOrder).all());
});

crudRoutes.post('/players/:playerId/career', async (c) => {
  const playerId = c.req.param('playerId');
  const data = await c.req.json();
  try {
    // 自动计算 sortOrder
    const existing = db.select().from(careerEntries).where(eq(careerEntries.playerId, playerId)).all();
    const sortOrder = existing.length;
    db.insert(careerEntries).values({ ...data, playerId, sortOrder }).run();
    return ok(c, { message: '添加成功' });
  } catch {
    return fail(c, 500, 'DB_ERROR', '添加失败');
  }
});

crudRoutes.put('/players/career/:id', async (c) => {
  const id = Number(c.req.param('id'));
  const data = await c.req.json();
  try {
    db.update(careerEntries).set(data).where(eq(careerEntries.id, id)).run();
    return ok(c, { message: '更新成功' });
  } catch {
    return fail(c, 500, 'DB_ERROR', '更新失败');
  }
});

crudRoutes.delete('/players/career/:id', (c) => {
  const id = Number(c.req.param('id'));
  try {
    db.delete(careerEntries).where(eq(careerEntries.id, id)).run();
    return ok(c, { message: '删除成功' });
  } catch {
    return fail(c, 500, 'DB_ERROR', '删除失败');
  }
});