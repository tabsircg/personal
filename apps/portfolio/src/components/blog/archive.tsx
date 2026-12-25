import { PenMark } from "@/components/home/pen-mark";
import { POSTS_PER_PAGE } from "@/content/blog";
import type { Post } from "@/lib/posts";
import { PostEntry } from "./post-entry";
import { TagLinks } from "./tag-links";

interface ArchiveProps {
  posts: Post[];
  tags: string[];
  active: string;
}

export function Archive({ posts, tags, active }: ArchiveProps) {
  return (
    <section data-archive={active} aria-labelledby="archive">
      <h2 id="archive">Archive</h2>

      <label className="archive__search">
        <span className="home__spoken">Search posts</span>
        <input type="search" placeholder="Search posts" />
        <PenMark id="search-box" shape="box" />
      </label>

      <nav aria-label="Filter by tag">
        <TagLinks tags={["all", ...tags]} active={active} />
      </nav>

      <ul className="entries">
        {posts.map((post, index) => (
          <PostEntry post={post} hidden={index >= POSTS_PER_PAGE} />
        ))}
      </ul>

      <p className="archive__empty" role="status" hidden={posts.length > 0}>
        Nothing matches <strong>#{active}</strong> yet. Try another?
      </p>

      <nav className="archive__pager" aria-label="Archive pages" hidden />
    </section>
  );
}
