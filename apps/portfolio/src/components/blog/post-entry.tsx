import { TurnLink } from "@/components/home/turn-link";
import { formatDate, type Post } from "@/lib/posts";

interface PostEntryProps {
  post: Post;
  hidden?: boolean;
}

const searchTextOf = ({ title, excerpt, kind, tags }: Post) =>
  [title, excerpt, kind, ...tags].join(" ").toLowerCase();

export function PostFacts({ post }: { post: Post }) {
  return (
    <>
      <time datetime={new Date(post.publishedAt).toISOString()}>
        {formatDate(post.publishedAt)}
      </time>
      {`, ${post.kind.replace(/-/g, " ")}, ${post.readTime} min read`}
    </>
  );
}

export function PostEntry({ post, hidden }: PostEntryProps) {
  return (
    <li data-search={searchTextOf(post)} hidden={hidden}>
      <h3>
        <TurnLink href={post.path}>{post.title}</TurnLink>
      </h3>
      <p className="entry__facts">
        <PostFacts post={post} />
      </p>
      <p>{post.excerpt}</p>
      {post.cover ? (
        <div className="entry__cover">
          <img
            src={post.cover}
            alt={`Cover image for ${post.title}`}
            loading="lazy"
          />
        </div>
      ) : null}
    </li>
  );
}
