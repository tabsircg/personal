import type { TocItem } from "@open-notion/serializers";
import Link from "next/link";

function renderItems(xs: TocItem[], withNav: boolean) {
  return xs.map((it) => (
    <li key={it.id}>
      <Link
        href={`#${it.id}`}
        {...(withNav ? { "data-nav": it.id } : {})}
        className={`toc__link ${it.level === 3 ? "toc__link--sub" : ""}`.trim()}
      >
        <span className="toc__bullet" aria-hidden="true" />
        <span className="toc__text">{it.text}</span>
      </Link>
      {it.children.length > 0 && (
        <ul className="toc__list">{renderItems(it.children, withNav)}</ul>
      )}
    </li>
  ));
}

export default function Toc({
  items,
  variant = "rail",
}: {
  items: TocItem[];
  variant?: "rail" | "inline";
}) {
  if (items.length === 0) return null;

  if (variant === "inline") {
    const total = items.reduce((n, i) => n + 1 + i.children.length, 0);
    return (
      <details className="toc__mobile">
        <summary className="toc__summary" aria-label="Table of contents">
          <span className="toc__summary-count">({total})</span>
          <span className="toc__summary-chevron" aria-hidden="true">
            ↓
          </span>
        </summary>
        <ul className="toc__list">{renderItems(items, false)}</ul>
      </details>
    );
  }

  return (
    <nav className="toc">
      <ul className="toc__list" id="toc-list">
        {renderItems(items, true)}
      </ul>
    </nav>
  );
}
