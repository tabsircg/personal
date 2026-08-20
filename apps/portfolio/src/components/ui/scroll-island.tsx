"use client";
import { useEffect } from "react";

export function ScrollIsland() {
  const SCROLL_EASE = 0.05;
  const SETTLE_PX = 0.4;
  const LINE_STEP_PX = 30;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let current = scrollY,
      target = current,
      raf = 0;
    const max = () => document.documentElement.scrollHeight - innerHeight;
    const loop = () => {
      current += (target - current) * SCROLL_EASE;
      if (Math.abs(target - current) < SETTLE_PX) current = target;
      scrollTo({ top: current, left: 0, behavior: "instant" });
      raf = current === target ? 0 : requestAnimationFrame(loop);
    };
    const onWheel = (e: WheelEvent) => {
      if (
        e.ctrlKey ||
        (e.target as Element | null)?.closest?.("[data-native-scroll]")
      )
        return;
      e.preventDefault();
      if (!raf) current = target = scrollY;
      const d = e.deltaMode ? e.deltaY * LINE_STEP_PX : e.deltaY;
      target = Math.max(0, Math.min(max(), target + d));
      raf ||= requestAnimationFrame(loop);
    };

    const onAnchorClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.('a[href^="#"]')) return;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("click", onAnchorClick);
    return () => {
      removeEventListener("wheel", onWheel);
      removeEventListener("click", onAnchorClick);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
