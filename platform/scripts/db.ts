import postgres from "postgres";

/** A one-connection client for scripts. Prefers the direct (unpooled) URL: migrations need a real session. */
export function connect() {
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is not set. Run with --env-file, e.g. a file from `vercel env pull`.");
    process.exit(1);
  }
  return postgres(url, { max: 1, onnotice: () => {} });
}
