import Link from "next/link";

export function TagPill({
  tag,
  asLink = true,
  scroll = true,
  className = "",
}: {
  tag: string;
  asLink?: boolean;
  scroll?: boolean;
  className?: string;
}) {
  const cls = `tag-pill ${className}`.trim();

  if (!asLink) {
    return <span className={cls}>#{tag}</span>;
  }

  return (
    <Link
      href={`/blog/tag/${encodeURIComponent(tag)}`}
      className={cls}
      scroll={scroll}
    >
      #{tag}
    </Link>
  );
}
