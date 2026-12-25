import { wantsStillness, type Setup } from "./setup";
import { playSound } from "./sound";

const DRAW_LINE = "0px 0px -18% 0px";

export const drawMarks: Setup = (page, signal) => {
  if (wantsStillness()) return;

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        (target as HTMLElement).dataset.drawn = "true";
        if (!document.querySelector(".curl")) playSound("pen");
        observer.unobserve(target);
      }),
    { rootMargin: DRAW_LINE },
  );
  signal.addEventListener("abort", () => observer.disconnect());

  page
    .querySelectorAll<HTMLElement>("[data-draw-on-view]")
    .forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.dataset.drawn = "false";
      observer.observe(element);
    });
};
