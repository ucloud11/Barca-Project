import type { Context } from 'hono';

type StatusCode = 200 | 400 | 401 | 403 | 404 | 409 | 422 | 429 | 500 | 502 | 503;

export function ok(c: Context, data: unknown) {
  return c.json({ data });
}

export function fail(c: Context, status: StatusCode, code: string, message: string) {
  return c.json({ error: { code, message } }, status);
}