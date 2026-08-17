import type { PostMeta } from "@/lib/postView";
import PostGrid from "./PostGrid";

export default function PostSection({
  label,
  posts,
}: {
  label: string;
  posts: PostMeta[];
}) {
  if (posts.length === 0) return null;

  return (
    <section className="post-section">
      <h2 className="post-section__label">{label}</h2>
      <PostGrid posts={posts} />
    </section>
  );
}
