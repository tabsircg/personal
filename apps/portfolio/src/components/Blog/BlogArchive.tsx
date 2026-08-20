"use client";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/postView";
import Filters from "./Filters";
import PostGrid from "./PostGrid";
import Pagination from "./Pagination";

const PER_PAGE = 9;

function matches(post: PostMeta, query: string) {
  const haystack = [post.title, post.excerpt, post.kind, ...post.tags]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.replace(/^#/, ""))
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export default function BlogArchive({
  posts,
  tags,
  active,
}: {
  posts: PostMeta[];
  tags: string[];
  active: string;
}) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const found = useMemo(
    () => (query.trim() ? posts.filter((p) => matches(p, query)) : posts),
    [posts, query],
  );

  const pageCount = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const current = Math.min(page, pageCount);
  const visible = found.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const search = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  return (
    <section className="archive">
      <h2 className="archive__heading">Archive</h2>

      <div className="archive__search">
        <svg
          className="archive__search-icon"
          viewBox="0 0 16 16"
          width="15"
          height="15"
          aria-hidden="true"
        >
          <path
            d="M7 1.5a5.5 5.5 0 1 1-3.6 9.67l-2.1 2.1a.75.75 0 0 1-1.06-1.06l2.1-2.1A5.5 5.5 0 0 1 7 1.5zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"
            fill="currentColor"
          />
        </svg>
        <input
          className="archive__input"
          type="search"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Search posts..."
          aria-label="Search posts"
        />
      </div>

      <Filters tags={tags} active={active} />

      {visible.length === 0 ? (
        <div className="archive__empty">
          <div className="archive__empty-mark" aria-hidden="true">
            ∅
          </div>
          <p className="body">
            {query.trim() ? (
              <>
                nothing matches <code>{query.trim()}</code> - try another?
              </>
            ) : (
              <>
                nothing tagged <code>#{active}</code> yet - try another?
              </>
            )}
          </p>
        </div>
      ) : (
        <PostGrid posts={visible} />
      )}

      <Pagination page={current} pageCount={pageCount} onGo={setPage} />
    </section>
  );
}
