import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

// ============ 球员 ============
export const players = sqliteTable('players', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  nameEn: text('name_en'),
  shirtNumber: integer('shirt_number'),
  position: text('position'),
  nationality: text('nationality'),
  nationalityFlag: text('nationality_flag'),
  birthDate: text('birth_date'),
  age: integer('age'),
  height: integer('height'),
  weight: integer('weight'),
  image: text('image'),
  joinedYear: integer('joined_year'),
  contractUntil: text('contract_until'),
  bio: text('bio'),
  socials: text('socials', { mode: 'json' }).$type<{ instagram?: string; twitter?: string }>(),
});

// ============ 球员赛季数据(一对多 → 拆表) ============
export const playerStats = sqliteTable('player_stats', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  playerId: text('player_id').notNull().references(() => players.id, { onDelete: 'cascade' }),
  season: text('season').notNull(),
  competition: text('competition'),
  appearances: integer('appearances'),
  starts: integer('starts'),
  minutes: integer('minutes'),
  goals: integer('goals'),
  assists: integer('assists'),
  yellowCards: integer('yellow_cards'),
  redCards: integer('red_cards'),
  passAccuracy: integer('pass_accuracy'),
  shotAccuracy: integer('shot_accuracy'),
  tacklesPerGame: real('tackles_per_game'),       // 0.3 这种小数用 real
  interceptionsPerGame: real('interceptions_per_game'),
  cleanSheets: integer('clean_sheets'),
  savesPerGame: real('saves_per_game'),
  goalsConceded: integer('goals_conceded'),
  ability: text('ability', { mode: 'json' }).$type<any>(),
});

// ============ 球员生涯(一对多 → 拆表) ============
export const careerEntries = sqliteTable('career_entries', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  playerId: text('player_id').notNull().references(() => players.id, { onDelete: 'cascade' }),
  season: text('season'),
  club: text('club'),
  clubLogo: text('club_logo'),
  appearances: integer('appearances'),
  goals: integer('goals'),
  loan: integer('loan', { mode: 'boolean' }),
  sortOrder: integer('sort_order'),               // 保留原数组顺序
});

// ============ 比赛(赛程 + 经典赛合并) ============
export const matches = sqliteTable('matches', {
  id: text('id').primaryKey(),
  kind: text('kind').notNull(),                   // 'fixture' | 'classic'
  competition: text('competition', { mode: 'json' }).$type<any>(),
  homeTeam: text('home_team', { mode: 'json' }).$type<any>(),
  awayTeam: text('away_team', { mode: 'json' }).$type<any>(),
  date: text('date'),
  time: text('time'),
  timezone: text('timezone'),
  venue: text('venue'),
  status: text('status'),
  score: text('score', { mode: 'json' }).$type<any>(),
  scorers: text('scorers', { mode: 'json' }).$type<any>(),
  lineup: text('lineup', { mode: 'json' }).$type<any>(),
  highlights: text('highlights'),
  stats: text('stats', { mode: 'json' }).$type<any>(),
  // 经典赛专属字段(赛程时这些为 null)
  narrative: text('narrative'),
  keyMoment: text('key_moment'),
  manOfTheMatch: text('man_of_the_match'),
  attendance: integer('attendance'),
});

// ============ 新闻 ============
export const news = sqliteTable('news', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  summary: text('summary'),
  content: text('content'),
  category: text('category'),
  author: text('author'),
  publishDate: text('publish_date'),
  image: text('image'),
  tags: text('tags', { mode: 'json' }).$type<string[]>(),
  relatedPlayerIds: text('related_player_ids', { mode: 'json' }).$type<string[]>(),
  relatedMatchIds: text('related_match_ids', { mode: 'json' }).$type<string[]>(),
  isFeatured: integer('is_featured', { mode: 'boolean' }),
});

// ============ 历史事件 ============
export const historyEvents = sqliteTable('history_events', {
  id: text('id').primaryKey(),
  year: integer('year'),
  title: text('title').notNull(),
  description: text('description'),
  era: text('era'),
  image: text('image'),
  isMilestone: integer('is_milestone', { mode: 'boolean' }),
  relatedPlayerIds: text('related_player_ids', { mode: 'json' }).$type<string[]>(),
  relatedTrophyIds: text('related_trophy_ids', { mode: 'json' }).$type<string[]>(),
});

// ============ 奖杯(第 1 步已建) ============
export const trophies = sqliteTable('trophies', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  nameEn: text('name_en'),
  competition: text('competition'),
  sortOrder: integer('sort_order'),
  count: integer('count'),
  seasons: text('seasons', { mode: 'json' }).$type<string[]>(),
  description: text('description'),
  image: text('image'),
  isMajor: integer('is_major', { mode: 'boolean' }),
});

// ============ 管理员 ============
export const admins = sqliteTable('admins', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  displayName: text('display_name'),
});

