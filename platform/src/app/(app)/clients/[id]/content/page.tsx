import { Suspense } from "react";
import { CalendarDays, Plus } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { CardsSkeleton } from "@/components/skeletons";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PostDialog, type PostFormOptions } from "@/features/posts/components/post-dialog";
import { postFormOptions } from "@/features/posts/options";
import { listClientPosts, type Post } from "@/features/posts/queries";
import { POST_STATUS, SOCIAL_PLATFORM } from "@/lib/enums";
import { formatDateTime } from "@/lib/time";

export const metadata = { title: "Content" };

export default function ClientContentPage(props: PageProps<"/clients/[id]/content">) {
  return (
    <Suspense fallback={<CardsSkeleton count={2} className="h-72" />}>
      <ClientContent params={props.params} />
    </Suspense>
  );
}

async function ClientContent({ params }: { params: PageProps<"/clients/[id]/content">["params"] }) {
  const { id } = await params;
  const [{ pipeline, published }, options] = await Promise.all([listClientPosts(id), postFormOptions()]);
  const planButton = <PostDialog clientId={id} options={options} trigger={<Button><Plus /> Plan a post</Button>} />;

  if (pipeline.length === 0 && published.length === 0) {
    return <EmptyState icon={CalendarDays} title="No posts yet" action={planButton}>Plan this client&apos;s social media posts and track them from idea to published.</EmptyState>;
  }

  return (
    <div className="grid gap-4">
      <div className="justify-self-end">{planButton}</div>
      <div className="grid gap-6 lg:grid-cols-2">
        <PostList title="In the pipeline" posts={pipeline} options={options} empty="Nothing planned. Time for new ideas." />
        <PostList title="Recently published" posts={published} options={options} empty="Nothing published yet." />
      </div>
    </div>
  );
}

function PostList({ title, posts, options, empty }: { title: string; posts: Post[]; options: PostFormOptions; empty: string }) {
  return (
    <Card className="content-start">
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent>
        {posts.length === 0 ? <p className="text-sm text-muted-foreground">{empty}</p> : (
          <ul className="divide-y">
            {posts.map((post) => (
              <li key={post.id}>
                <PostDialog post={post} options={options} trigger={
                  <button type="button" className="grid w-full gap-1 py-3 text-left hover:bg-muted/40">
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-medium">{post.title}</span>
                      <StatusBadge of={POST_STATUS} value={post.status} />
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {post.publishAt ? formatDateTime(post.publishAt) : "No date yet"}
                      {post.channels.length > 0 && ` · ${post.channels.map((c) => `${SOCIAL_PLATFORM.label(c.platform)} ${c.handle}`).join(", ")}`}
                      {post.assigneeName && ` · ${post.assigneeName}`}
                    </span>
                  </button>
                } />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
