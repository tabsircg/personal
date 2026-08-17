import Link from "next/link";

export default function Filters({
  tags,
  active,
}: {
  tags: string[];
  active: string;
}) {
  return (
    <nav className="archive__filters" aria-label="Filter by tag">
      {tags.map((t) => {
        const isOn = active === t;
        return (
          <Link
            key={t}
            href={t === "all" ? "/blog" : `/blog/tag/${encodeURIComponent(t)}`}
            aria-current={isOn ? "page" : undefined}
            className="tag-pill archive__filter"
            scroll={false}
          >
            #{t}
          </Link>
        );
      })}
    </nav>
  );
}
