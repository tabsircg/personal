"use client";

import { useEffect } from "react";
import { mountCaseHeroField } from "@/toys/case-hero-field";

const COUNT_MS = 1400;

export function CaseStudyIsland() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".cs");
    if (!root) return;

    root.dataset.live = "";

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const field = root.querySelector<HTMLCanvasElement>('[data-ref="field"]');
    const stopField = field ? mountCaseHeroField(field) : undefined;

    const runCount = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      const dec = Number(el.dataset.dec ?? 0);
      if (reduced || !Number.isFinite(end)) return;

      const format = (value: number) =>
        value.toLocaleString("en-US", {
          minimumFractionDigits: dec,
          maximumFractionDigits: dec,
        });

      const started = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - started) / COUNT_MS);
        el.textContent = format(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.shown = "";
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(runCount);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
      if (node.getBoundingClientRect().bottom < 0) node.dataset.shown = "";
      io.observe(node);
    });

    return () => {
      io.disconnect();
      stopField?.();
    };
  }, []);

  return null;
}
