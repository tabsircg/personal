import Link from "next/link";
import type { Neighbour } from "@/lib/posts";

function NeighbourCard({
  direction,
  neighbour,
}: {
  direction: "prev" | "next";
  neighbour: Neighbour | null | undefined;
}) {
  const isPrev = direction === "prev";
  const side = isPrev ? "post-nav__card--prev" : "post-nav__card--next";

  if (!neighbour) {
    return (
      <div
        className={`post-nav__card post-nav__card--empty ${side}`}
        aria-hidden="true"
      >
        <span className="post-nav__dir">
          {isPrev ? "- oldest" : "newest -"}
        </span>
      </div>
    );
  }

  return (
    <Link href={`/blog/${neighbour.slug}`} className={`post-nav__card ${side}`}>
      <span className="post-nav__dir">
        {isPrev && (
          <span className="post-nav__arrow" aria-hidden="true">
            ←
          </span>
        )}
        {isPrev ? "previous" : "next"}
        {!isPrev && (
          <span className="post-nav__arrow" aria-hidden="true">
            →
          </span>
        )}
      </span>
      <span className="post-nav__title">{neighbour.title}</span>
    </Link>
  );
}

export default function PostFooter({
  prev,
  next,
}: {
  prev?: Neighbour | null;
  next?: Neighbour | null;
}) {
  return (
    <footer className="post-nav">
      <div className="post-nav__rule" aria-hidden="true" />

      <div className="post-nav__pair">
        <NeighbourCard direction="prev" neighbour={prev} />
        <NeighbourCard direction="next" neighbour={next} />
      </div>

      <div className="post-nav__home">
        <Link href="/blog" className="cta cta--quiet">
          ← ALL WRITING
        </Link>
      </div>
    </footer>
  );
}
