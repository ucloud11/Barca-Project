import { Hono } from 'hono';
import { cors } from 'hono/cors';  // ← 添加
import { publicRoutes } from './routes/public';
import { authRoutes } from './routes/admin/auth';
import { crudRoutes } from './routes/admin/crud';

export const app = new Hono();

// 添加 CORS 中间件（允许前端携带 cookie）
app.use('/api/*', cors({
  origin: 'http://localhost:5173',
  credentials: true,  // ← 允许携带 cookie
}));

app.get('/api/health', (c) =>
  c.json({ data: { status: 'ok', uptime: process.uptime() } }),
);

app.route('/api', publicRoutes);
app.route('/api/admin', authRoutes);
app.route('/api/admin', crudRoutes);