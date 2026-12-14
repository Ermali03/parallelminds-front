import "server-only";
import postgres from "postgres";

/**
 * One shared connection pool per server instance (kept across hot reloads in development).
 * Columns arrive camelCased, row helpers (`sql(row)`) accept camelCase keys, and `date` columns stay
 * plain "YYYY-MM-DD" strings so a due date never shifts with the server's time zone.
 */
function connect() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set.");
  return postgres(url, {
    max: process.env.VERCEL ? 3 : 10,
    idle_timeout: 30,
    // Neon's PgBouncer pooler does not support prepared statements.
    prepare: !url.includes("-pooler."),
    transform: { ...postgres.camel, undefined: null },
    types: {
      date: { to: 1082, from: [1082], serialize: (v: string) => v, parse: (v: string) => v },
    },
  });
}

const globalForDb = globalThis as unknown as { sql?: ReturnType<typeof connect> };

export const sql = globalForDb.sql ?? connect();

if (process.env.NODE_ENV !== "production") globalForDb.sql = sql;

type Types = typeof sql extends postgres.Sql<infer T> ? T : never;

/** The pool or an open transaction, for helpers that take part in a caller's transaction. */
export type Db = typeof sql | postgres.TransactionSql<Types>;

/** True when `error` is a unique-constraint violation, optionally on one named constraint. */
export function isUniqueViolation(error: unknown, constraint?: string) {
  if (!(error instanceof postgres.PostgresError) || error.code !== "23505") return false;
  return !constraint || error.constraint_name === constraint;
}

/** True when a row points at something that no longer exists (foreign-key violation). */
export function isMissingReference(error: unknown) {
  return error instanceof postgres.PostgresError && error.code === "23503";
}

/** An ILIKE pattern matching `term` anywhere, with % and _ in the term taken literally. */
export function contains(term: string) {
  return `%${term.replace(/[\\%_]/g, "\\$&")}%`;
}
