import { serve } from '@hono/node-server';
import { app } from './app';

// Load .env (from apps/server, the workspace cwd). Optional — falls back to real env vars.
try {
  process.loadEnvFile();
} catch {
  // no .env present
}

const port = Number(process.env.PORT ?? 3000);

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Barca API running at http://localhost:${info.port}`);
});
