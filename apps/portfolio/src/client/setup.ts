export type Setup = (page: HTMLElement, signal: AbortSignal) => void;

export const wantsStillness = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp = (value: number) => Math.min(1, Math.max(0, value));

export const onScroll = (read: () => void, signal: AbortSignal) => {
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(read);
  };

  schedule();
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", schedule, { signal });
  signal.addEventListener("abort", () => cancelAnimationFrame(frame));
};
