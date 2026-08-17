"use client";

const WINDOW = 5;

function pageWindow(page: number, pageCount: number) {
  const start = Math.max(
    1,
    Math.min(page - Math.floor(WINDOW / 2), pageCount - WINDOW + 1),
  );
  const span = Math.min(WINDOW, pageCount);
  return Array.from({ length: span }, (_, i) => start + i);
}

export default function Pagination({
  page,
  pageCount,
  onGo,
}: {
  page: number;
  pageCount: number;
  onGo: (page: number) => void;
}) {
  if (pageCount < 2) return null;

  const atStart = page === 1;
  const atEnd = page === pageCount;

  return (
    <nav className="pager" aria-label="Archive pages">
      <button
        type="button"
        className="pager__step"
        onClick={() => onGo(1)}
        disabled={atStart}
      >
        First
      </button>
      <button
        type="button"
        className="pager__step"
        onClick={() => onGo(page - 1)}
        disabled={atStart}
      >
        <span aria-hidden="true">‹</span> Back
      </button>

      {pageWindow(page, pageCount).map((n) => (
        <button
          key={n}
          type="button"
          className="pager__num"
          aria-current={n === page ? "page" : undefined}
          onClick={() => onGo(n)}
        >
          {n}
        </button>
      ))}

      <button
        type="button"
        className="pager__step"
        onClick={() => onGo(page + 1)}
        disabled={atEnd}
      >
        Next <span aria-hidden="true">›</span>
      </button>
      <button
        type="button"
        className="pager__step"
        onClick={() => onGo(pageCount)}
        disabled={atEnd}
      >
        Last
      </button>
    </nav>
  );
}
