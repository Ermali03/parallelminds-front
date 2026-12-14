import { checkWebsites, isCronRequest, liveWebsites } from "@/features/websites/monitor";

export const maxDuration = 60;

/** Daily uptime and certificate check of every live website (schedule in vercel.json). */
export async function GET(request: Request) {
  if (!isCronRequest(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const results = await checkWebsites(await liveWebsites());
  return Response.json({ checked: results.length, down: results.filter((r) => !r.ok).length });
}
