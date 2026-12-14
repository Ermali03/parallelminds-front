import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { connect as tlsConnect } from "node:tls";
import { sql } from "@/lib/db";

const TIMEOUT_MS = 10_000;
const CONCURRENCY = 6;
const USER_AGENT = "ParallelMinds-Monitor/1.0 (+https://parallelminds.de)";

export type Probe = { ok: boolean; statusCode: number | null; responseMs: number | null; sslExpiresAt: Date | null; error: string | null };

/** Loads the home page over HTTPS and reads the certificate, both with a timeout. */
export async function probe(domain: string): Promise<Probe> {
  const [page, certificate] = await Promise.allSettled([loadHomePage(domain), certificateExpiry(domain)]);
  const sslExpiresAt = certificate.status === "fulfilled" ? certificate.value : null;
  if (page.status === "rejected") return { ok: false, statusCode: null, responseMs: null, sslExpiresAt, error: describe(page.reason) };
  const { statusCode, responseMs } = page.value;
  const ok = statusCode < 400;
  return { ok, statusCode, responseMs, sslExpiresAt, error: ok ? null : `Responded with HTTP ${statusCode}` };
}

async function loadHomePage(domain: string) {
  const started = performance.now();
  const response = await fetch(`https://${domain}/`, {
    redirect: "follow", cache: "no-store", headers: { "user-agent": USER_AGENT }, signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const responseMs = Math.round(performance.now() - started);
  await response.body?.cancel();
  return { statusCode: response.status, responseMs };
}

/** Reads the certificate even when it is invalid, so an expired one still shows its date. */
function certificateExpiry(host: string): Promise<Date | null> {
  return new Promise((resolve, reject) => {
    const socket = tlsConnect({ host, port: 443, servername: host, rejectUnauthorized: false, timeout: TIMEOUT_MS }, () => {
      const validTo = socket.getPeerCertificate().valid_to;
      socket.end();
      resolve(validTo ? new Date(validTo) : null);
    });
    socket.once("timeout", () => socket.destroy(new Error("TLS handshake timed out")));
    socket.once("error", reject);
  });
}

function describe(error: unknown): string {
  if (!(error instanceof Error)) return "Unknown error";
  if (error.name === "TimeoutError") return `No response within ${TIMEOUT_MS / 1000} seconds`;
  const cause = error.cause instanceof Error ? error.cause.message : null;
  return (cause ?? error.message).slice(0, 300);
}

/** Probes websites a few at a time, records every result, and drops history older than six months. */
export async function checkWebsites(websites: { id: string; domain: string }[]) {
  const results: (Probe & { websiteId: string })[] = [];
  const queue = [...websites];
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    for (let site = queue.shift(); site; site = queue.shift()) results.push({ websiteId: site.id, ...(await probe(site.domain)) });
  }));
  if (results.length) await sql`insert into website_checks ${sql(results)}`;
  await sql`delete from website_checks where checked_at < now() - interval '180 days'`;
  return results;
}

export function liveWebsites() {
  return sql<{ id: string; domain: string }[]>`select id, domain::text from websites where status = 'live'`;
}

/** Vercel Cron sends `Authorization: Bearer $CRON_SECRET`. Without a secret configured, nobody gets in. */
export function isCronRequest(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(request.headers.get("authorization") ?? ""), digest(`Bearer ${secret}`));
}
