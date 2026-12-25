import type { Setup } from "./setup";

const READING_BAND = "-20% 0px -78% 0px";

export const followHeadings: Setup = (page, signal) => {
  const links = new Map(
    Array.from(
      page.querySelectorAll<HTMLElement>(".toc [data-heading]"),
      (link) => [link.dataset.heading, link],
    ),
  );
  if (!links.size) return;
  let active: HTMLElement | undefined;

  const observer = new IntersectionObserver(
    (entries) => {
      const reached = entries.findLast((entry) => entry.isIntersecting);
      const link = reached && links.get(reached.target.id);
      if (!link || link === active) return;
      active?.removeAttribute("aria-current");
      link.setAttribute("aria-current", "true");
      active = link;
    },
    { rootMargin: READING_BAND },
  );
  signal.addEventListener("abort", () => observer.disconnect());

  page
    .querySelectorAll(".prose :is(h2, h3, h4)[id]")
    .forEach((heading) => observer.observe(heading));
};
