import type { PostMeta } from "@/lib/postView";
import PostCard from "./PostCard";

export default function PostGrid({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="post-grid">
      {posts.map((p) => (
        <PostCard key={p.slug} post={p} />
      ))}
    </ul>
  );
}
