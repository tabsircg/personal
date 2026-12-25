import { POSTS_PER_PAGE } from "@/content/blog";
import type { Setup } from "./setup";

const WINDOW = 5;

const wordsOf = (query: string) =>
  query
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.replace(/^#/, ""))
    .filter(Boolean);

const numbersAround = (page: number, count: number) => {
  const start = Math.max(
    1,
    Math.min(page - Math.floor(WINDOW / 2), count - WINDOW + 1),
  );
  return Array.from(
    { length: Math.min(WINDOW, count) },
    (_, index) => start + index,
  );
};

const pagerButton = (label: string, target: number, isDisabled: boolean) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset.page = String(target);
  button.disabled = isDisabled;
  return button;
};

export const searchArchive: Setup = (page) => {
  const archive = page.querySelector<HTMLElement>("[data-archive]");
  const input = archive?.querySelector("input");
  const pager = archive?.querySelector<HTMLElement>(".archive__pager");
  const empty = archive?.querySelector<HTMLElement>(".archive__empty");
  const emptyTerm = empty?.querySelector("strong");
  if (!archive || !input || !pager || !empty || !emptyTerm) return;

  const posts = Array.from(
    archive.querySelectorAll<HTMLElement>("[data-search]"),
  );
  let current = 1;

  const show = () => {
    const query = input.value.trim();
    const words = wordsOf(query);
    const found = posts.filter((post) =>
      words.every((word) => post.dataset.search?.includes(word)),
    );
    const count = Math.max(1, Math.ceil(found.length / POSTS_PER_PAGE));
    current = Math.min(current, count);
    const shown = new Set(
      found.slice((current - 1) * POSTS_PER_PAGE, current * POSTS_PER_PAGE),
    );
    posts.forEach((post) => {
      post.hidden = !shown.has(post);
    });

    empty.hidden = found.length > 0;
    emptyTerm.textContent = query || `#${archive.dataset.archive}`;

    const isFirst = current === 1;
    const isLast = current === count;
    pager.hidden = count < 2;
    pager.replaceChildren(
      pagerButton("First", 1, isFirst),
      pagerButton("Back", current - 1, isFirst),
      ...numbersAround(current, count).map((number) => {
        const button = pagerButton(String(number), number, false);
        if (number === current) button.setAttribute("aria-current", "page");
        return button;
      }),
      pagerButton("Next", current + 1, isLast),
      pagerButton("Last", count, isLast),
    );
  };

  input.addEventListener("input", () => {
    current = 1;
    show();
  });
  pager.addEventListener("click", ({ target }) => {
    if (!(target instanceof HTMLButtonElement)) return;
    current = Number(target.dataset.page);
    show();
    pager.querySelector<HTMLElement>("[aria-current]")?.focus();
  });
  show();
};
