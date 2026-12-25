import { onScroll, type Setup } from "./setup";

const READING_LINE = 0.45;
const END_MARGIN = 8;

const items = Array.from(
  document.querySelectorAll<HTMLElement>(".home__stub [data-section]"),
);
const face = document.querySelector<HTMLElement>(".home__face");

const show = (current: string, isFaceShown: boolean) => {
  if (face) face.dataset.shown = String(isFaceShown);
  items.forEach((item) => {
    const isCurrent = item.dataset.section === current;
    item.dataset.drawn = String(isCurrent);
    if (isCurrent) item.setAttribute("aria-current", "true");
    else item.removeAttribute("aria-current");
  });
};

export const markSection: Setup = (page, signal) => {
  const path = window.location.pathname;
  if (path !== "/") {
    show(path.startsWith("/projects/") ? "work" : "", true);
    return;
  }

  const sections = items.map((item) => item.dataset.section ?? "");
  const headings = sections.map((id) => page.querySelector(`#${id}`));

  onScroll(() => {
    const line = window.innerHeight * READING_LINE;
    const isAtEnd =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - END_MARGIN;
    const passed = headings.findLastIndex(
      (heading) => heading && heading.getBoundingClientRect().top < line,
    );
    const index = isAtEnd ? sections.length - 1 : passed;
    show(sections[index] ?? "", index >= 0);
  }, signal);
};
