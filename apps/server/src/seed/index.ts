import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import { sql, eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { db} from '../db';
import {
  players, playerStats, careerEntries, matches, news, historyEvents, trophies, admins,
} from '../db/schema';

try { process.loadEnvFile(); } catch {}

const dataDir = join(dirname(fileURLToPath(import.meta.url)), 'data');
function readJson<T>(name: string): T {
  return JSON.parse(readFileSync(join(dataDir, name), 'utf-8')) as T;
}

// 1. 清空(先子表后父表)
db.delete(playerStats).run();
db.delete(careerEntries).run();
db.delete(matches).run();
db.delete(news).run();
db.delete(historyEvents).run();
db.delete(trophies).run();
db.delete(players).run();
db.delete(admins).run();

// 2. 球员
db.insert(players).values(readJson<any[]>('players.json')).run();

// 3. 生涯(扁平化成行)
const careerRows: any[] = [];
for (const [playerId, entries] of Object.entries(readJson<Record<string, any[]>>('career.json'))) {
  entries.forEach((e, i) => careerRows.push({
    playerId, season: e.season, club: e.club, clubLogo: e.clubLogo ?? null,
    appearances: e.appearances, goals: e.goals, loan: e.loan ?? false, sortOrder: i,
  }));
}
if (careerRows.length) db.insert(careerEntries).values(careerRows).run();

// 4. 赛季数据
db.insert(playerStats).values(readJson<any[]>('player-stats.json')).run();

// 5. 赛程 + 经典赛合并进 matches(kind 区分)
const matchRows: any[] = [];
for (const m of readJson<any[]>('fixtures.json')) matchRows.push({ kind: 'fixture', ...m });
for (const c of readJson<any[]>('classic-matches.json')) {
  matchRows.push({
    kind: 'classic', ...c.match,
    narrative: c.narrative, keyMoment: c.keyMoment,
    manOfTheMatch: c.manOfTheMatch, attendance: c.attendance,
  });
}
if (matchRows.length) db.insert(matches).values(matchRows).run();

// 6-8. 新闻 / 历史 / 奖杯
db.insert(news).values(readJson<any[]>('news.json')).run();
db.insert(historyEvents).values(readJson<any[]>('history-events.json')).run();
db.insert(trophies).values(readJson<any[]>('trophies.json')).run();

// 9. 管理员
// 在 seed 脚本中，找到管理员创建部分
const username = process.env.ADMIN_USERNAME ?? 'admin';
const password = process.env.ADMIN_PASSWORD ?? 'admin123';

// 检查是否已存在
const existing = db.select().from(admins).where(eq(admins.username, username)).get();

if (existing) {
  // 更新密码
  db.update(admins)
    .set({ passwordHash: bcrypt.hashSync(password, 10) })
    .where(eq(admins.username, username))
    .run();
} else {
  // 插入新管理员
  db.insert(admins).values({
    username,
    passwordHash: bcrypt.hashSync(password, 10),
    displayName: '管理员',
  }).run();
}

// 汇总
const all = { players, playerStats, careerEntries, matches, news, historyEvents, trophies, admins };
for (const [name, table] of Object.entries(all)) {
  const n = db.select({ n: sql<number>`count(*)` }).from(table).all()[0]?.n ?? 0;
  console.log(`${name}: ${n} 行`);
}
console.log('seed 完成');
