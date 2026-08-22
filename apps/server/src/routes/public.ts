import { Hono } from 'hono';
import { eq, asc } from 'drizzle-orm';
import { db } from '../db';
import { players, playerStats, careerEntries, matches, news, historyEvents, trophies } from '../db/schema';
import { ok, fail } from '../lib/response';

export const publicRoutes = new Hono();

// 球员列表(可按位置筛选 ?position=FW)
publicRoutes.get('/players', (c) => {
  const position = c.req.query('position');
  const rows = position
    ? db.select().from(players).where(eq(players.position, position)).all()
    : db.select().from(players).all();
  return ok(c, rows);
});

// 球员详情(带赛季数据 + 生涯)
publicRoutes.get('/players/:id', (c) => {
  const id = c.req.param('id');
  const player = db.select().from(players).where(eq(players.id, id)).get();
  if (!player) return fail(c, 404, 'NOT_FOUND', '球员不存在');
  const stats = db.select().from(playerStats).where(eq(playerStats.playerId, id)).all();
  const career = db.select().from(careerEntries).where(eq(careerEntries.playerId, id)).orderBy(asc(careerEntries.sortOrder)).all();
  return ok(c, { ...player, stats, career });
});

// 新闻列表(可按分类 ?category=transfer)
publicRoutes.get('/news', (c) => {
  const category = c.req.query('category');
  const rows = category
    ? db.select().from(news).where(eq(news.category, category)).all()
    : db.select().from(news).all();
  return ok(c, rows);
});

// 新闻详情
publicRoutes.get('/news/:id', (c) => {
  const row = db.select().from(news).where(eq(news.id, c.req.param('id'))).get();
  if (!row) return fail(c, 404, 'NOT_FOUND', '新闻不存在');
  return ok(c, row);
});

// 赛程列表
publicRoutes.get('/fixtures', (c) => {
  return ok(c, db.select().from(matches).where(eq(matches.kind, 'fixture')).all());
});

// 经典赛列表
publicRoutes.get('/classic-matches', (c) => {
  return ok(c, db.select().from(matches).where(eq(matches.kind, 'classic')).all());
});

// 经典赛详情
publicRoutes.get('/classic-matches/:id', (c) => {
  const row = db.select().from(matches).where(eq(matches.id, c.req.param('id'))).get();
  if (!row) return fail(c, 404, 'NOT_FOUND', '比赛不存在');
  return ok(c, row);
});

// 球员数据统计(带球员名)
publicRoutes.get('/stats', (c) => {
  const stats = db.select().from(playerStats).all();
  const nameMap = new Map(db.select().from(players).all().map((p) => [p.id, p.name]));
  return ok(c, stats.map((s) => ({ ...s, playerName: nameMap.get(s.playerId) ?? s.playerId })));
});

// 历史事件(按年份升序)
publicRoutes.get('/history', (c) => {
  return ok(c, db.select().from(historyEvents).orderBy(asc(historyEvents.year)).all());
});

// 奖杯
publicRoutes.get('/trophies', (c) => {
  return ok(c, db.select().from(trophies).all());
});
