import { Hono } from 'hono';
import { publicRoutes } from './routes/public';

export const app = new Hono();

app.get('/api/health', (c) =>
  c.json({ data: { status: 'ok', uptime: process.uptime() } }),
);

app.route('/api', publicRoutes);
