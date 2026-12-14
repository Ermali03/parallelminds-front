// Applies db/migrations/*.sql in order, each in its own transaction, skipping those already applied.
//   pnpm db:migrate
import { readdir, readFile } from "node:fs/promises";
import { connect } from "./db.ts";

const dir = new URL("../db/migrations/", import.meta.url);
const sql = connect();

await sql`create table if not exists schema_migrations (version text primary key, applied_at timestamptz not null default now())`;
const applied = new Set((await sql<{ version: string }[]>`select version from schema_migrations`).map((row) => row.version));

const files = (await readdir(dir)).filter((file) => file.endsWith(".sql")).sort();
for (const file of files) {
  const version = file.replace(/\.sql$/, "");
  if (applied.has(version)) continue;
  const source = await readFile(new URL(file, dir), "utf8");
  await sql.begin(async (tx) => {
    await tx.unsafe(source);
    await tx`insert into schema_migrations (version) values (${version})`;
  });
  console.log(`applied ${version}`);
}

console.log(`Database is up to date (${files.length} migration${files.length === 1 ? "" : "s"}).`);
await sql.end();
