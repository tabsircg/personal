import { clamp, type Setup } from "./setup";

const REST_WEIGHT = 700;
const PEAK_WEIGHT = 900;
const REACH_IN_EMS = 2.6;

export const weighTitle: Setup = (page, signal) => {
  const heading = page.querySelector<HTMLElement>("[data-weighs]");
  const canReact = matchMedia(
    "(hover: hover) and (prefers-reduced-motion: no-preference)",
  ).matches;
  if (!heading || !canReact) return;

  const cells = Array.from(
    heading.querySelectorAll<HTMLElement>(".home__letter"),
  );
  let frame = 0;

  const weigh = (x: number, y: number) => {
    const reach = parseFloat(getComputedStyle(heading).fontSize) * REACH_IN_EMS;
    const distances = cells.map((cell) => {
      const box = cell.getBoundingClientRect();
      return Math.hypot(
        x - box.left - box.width / 2,
        y - box.top - box.height / 2,
      );
    });

    cells.forEach((cell, index) => {
      const closeness = clamp(1 - distances[index] / reach);
      const weight = REST_WEIGHT + (PEAK_WEIGHT - REST_WEIGHT) * closeness;
      (cell.firstElementChild as HTMLElement).style.fontWeight = String(
        Math.round(weight),
      );
    });
  };

  const follow = (event: PointerEvent) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => weigh(event.clientX, event.clientY));
  };

  window.addEventListener("pointermove", follow, { passive: true, signal });
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
};
