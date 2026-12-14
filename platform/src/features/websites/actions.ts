"use server";

import { z } from "zod";
import { command, failure, formAction, success } from "@/lib/action";
import { logActivity } from "@/lib/activity";
import { isUniqueViolation, sql } from "@/lib/db";
import { WEBSITE_STATUS } from "@/lib/enums";
import { enumOf, id, optionalDay, optionalId, optionalText, optionalUrl } from "@/lib/validation";
import { checkWebsites, liveWebsites } from "./monitor";

/** "https://Example.com/about" → "example.com"; international names are stored in their ASCII form. */
const domain = z
  .string("Required")
  .trim()
  .min(1, "Required")
  .transform((value, ctx) => {
    try {
      return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).hostname.replace(/\.$/, "");
    } catch {
      ctx.addIssue({ code: "custom", message: "Enter a domain like example.com" });
      return z.NEVER;
    }
  })
  .pipe(z.string().regex(/^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/, "Enter a domain like example.com"));

const WebsiteInput = z.object({
  id: optionalId,
  clientId: id,
  domain,
  status: enumOf(WEBSITE_STATUS.values),
  stack: optionalText(60),
  hosting: optionalText(60),
  repositoryUrl: optionalUrl,
  launchedOn: optionalDay,
  domainRenewsOn: optionalDay,
  hostingRenewsOn: optionalDay,
  notes: optionalText(2000),
});

export const saveWebsite = formAction(WebsiteInput, async ({ id: websiteId, clientId, ...website }, user) => {
  try {
    if (websiteId) await sql`update websites set ${sql(website)} where id = ${websiteId} and client_id = ${clientId}`;
    else await sql`insert into websites ${sql({ ...website, clientId })}`;
  } catch (error) {
    if (isUniqueViolation(error)) return failure("This domain is already on file.", { domain: "Another website already uses this domain" });
    throw error;
  }
  await logActivity({
    actorId: user.id, clientId, entity: "website", entityId: websiteId, action: websiteId ? "updated" : "created",
    summary: `${websiteId ? "Updated" : "Added"} website ${website.domain}`,
  });
  return success(websiteId ? "Website saved" : "Website added");
});

export const deleteWebsite = command(id, async (websiteId, user) => {
  const [row] = await sql<{ domain: string; clientId: string }[]>`delete from websites where id = ${websiteId} returning domain::text, client_id`;
  if (!row) return failure("This website no longer exists.");
  await logActivity({ actorId: user.id, clientId: row.clientId, entity: "website", entityId: websiteId, action: "deleted", summary: `Removed website ${row.domain}` });
  return success("Website removed");
});

export const checkWebsite = command(id, async (websiteId) => {
  const [site] = await sql<{ id: string; domain: string }[]>`select id, domain::text from websites where id = ${websiteId}`;
  if (!site) return failure("This website no longer exists.");
  const [result] = await checkWebsites([site]);
  return result.ok
    ? success(`${site.domain} is up (${result.responseMs} ms)`)
    : success(`${site.domain} is down: ${result.error}`, { warning: true });
});

export const checkAllWebsites = command(z.void(), async () => {
  const results = await checkWebsites(await liveWebsites());
  const down = results.filter((r) => !r.ok).length;
  if (results.length === 0) return success("No live websites to check");
  const checked = `Checked ${results.length} website${results.length === 1 ? "" : "s"}`;
  return down ? success(`${checked}: ${down} down`, { warning: true }) : success(`${checked}: all up`);
});
