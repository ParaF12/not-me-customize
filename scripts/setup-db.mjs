import { createClient } from "@libsql/client";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

await client.execute(`
  CREATE TABLE IF NOT EXISTS sites (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    data TEXT NOT NULL DEFAULT '{}',
    theme TEXT NOT NULL DEFAULT 'light',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )
`);

const rows = await client.execute("SELECT name FROM sqlite_master WHERE type='table'");
console.log("tables:", rows.rows.map((r) => r.name));
