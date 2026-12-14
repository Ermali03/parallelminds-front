"use server";

import { z } from "zod";
import { command, failure, formAction, success } from "@/lib/action";
import { logActivity } from "@/lib/activity";
import { sql } from "@/lib/db";
import { POST_STATUS } from "@/lib/enums";
import { fromLocalDateTime } from "@/lib/time";
import { enumOf, id, many, optionalId, optionalLocalDateTime, optionalText, optionalUrl, text } from "@/lib/validation";

const PostInput = z
  .object({
    id: optionalId,
    clientId: id,
    title: text(160),
    caption: optionalText(5000),
    status: enumOf(POST_STATUS.values),
    publishAt: optionalLocalDateTime,
    assigneeId: optionalId,
    assetUrl: optionalUrl,
    accountIds: many(id),
  })
  .refine((post) => post.publishAt || !["scheduled", "published"].includes(post.status), {
    path: ["publishAt"], message: "Scheduled and published posts need a date",
  });

export const savePost = formAction(PostInput, async ({ id: postId, accountIds, publishAt, ...fields }, user) => {
  const post = { ...fields, publishAt: publishAt ? fromLocalDateTime(publishAt) : null };
  const savedId = await sql.begin(async (tx) => {
    const [row] = postId
      ? await tx<{ id: string }[]>`update posts set ${tx(post)} where id = ${postId} and client_id = ${post.clientId} returning id`
      : await tx<{ id: string }[]>`insert into posts ${tx({ ...post, createdBy: user.id })} returning id`;
    if (!row) return null;
    // Channels are replaced as a set; the composite keys reject accounts of another client.
    await tx`delete from post_channels where post_id = ${row.id}`;
    if (accountIds.length) {
      await tx`insert into post_channels ${tx(accountIds.map((accountId) => ({ postId: row.id, accountId, clientId: post.clientId })))}`;
    }
    await logActivity({
      actorId: user.id, clientId: post.clientId, entity: "post", entityId: row.id, action: postId ? "updated" : "created",
      summary: `${postId ? "Updated" : "Planned"} post “${post.title}” (${POST_STATUS.label(post.status)})`,
    }, tx);
    return row.id;
  });
  if (!savedId) return failure("This post no longer exists.");
  return success(postId ? "Post saved" : "Post planned");
});

export const deletePost = command(id, async (postId, user) => {
  const [row] = await sql<{ title: string; clientId: string }[]>`delete from posts where id = ${postId} returning title, client_id`;
  if (!row) return failure("This post no longer exists.");
  await logActivity({ actorId: user.id, clientId: row.clientId, entity: "post", entityId: postId, action: "deleted", summary: `Deleted post “${row.title}”` });
  return success("Post deleted");
});
