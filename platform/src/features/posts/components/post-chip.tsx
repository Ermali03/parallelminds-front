"use client";

import { cn } from "cn";
import { TONE_CLASSES } from "@/components/status-badge";
import { POST_STATUS } from "@/lib/enums";
import { formatTime } from "@/lib/time";
import type { Post } from "../queries";
import { PostDialog, type PostFormOptions } from "./post-dialog";

/** A post on the calendar, coloured by status; opens the post when clicked. */
export function PostChip({ post, options, showClient = true }: { post: Post; options: PostFormOptions; showClient?: boolean }) {
  return (
    <PostDialog post={post} options={options} trigger={
      <button
        type="button"
        title={`${post.title} · ${POST_STATUS.label(post.status)}`}
        className={cn("grid w-full rounded-md px-1.5 py-1 text-left text-xs ring-1 ring-inset", TONE_CLASSES[POST_STATUS.tone(post.status)])}
      >
        <span className="truncate font-medium">
          {post.publishAt && <span className="mr-1 font-mono font-normal tabular-nums opacity-70">{formatTime(post.publishAt)}</span>}
          {post.title}
        </span>
        {showClient && <span className="truncate opacity-70">{post.clientName}</span>}
      </button>
    } />
  );
}
