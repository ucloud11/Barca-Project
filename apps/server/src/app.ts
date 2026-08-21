import { Hono } from 'hono';

export const app = new Hono();

app.get('/api/health', (c) =>
  c.json({ data: { status: 'ok', uptime: process.uptime() } }),
);
