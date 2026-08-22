import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',                    // 数据库类型
  schema: './src/db/schema.ts',         // 表定义文件的位置
  out: './src/db/migrations',           // 生成的 SQL 存哪
  dbCredentials: { url: './data/barca.db' }, // 数据库文件在哪
});