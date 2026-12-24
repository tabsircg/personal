"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { playSound } from "./sound";

const DRAW_LINE = "0px 0px -18% 0px";

interface DrawOnViewProps {
  className: string;
  children: ReactNode;
}

export function DrawOnView({ className, children }: DrawOnViewProps) {
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = holder.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.drawn = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.drawn = "true";
        if (!document.querySelector(".curl")) playSound("pen");
        observer.disconnect();
      },
      { rootMargin: DRAW_LINE },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.drawn;
    };
  }, []);

  return (
    <div ref={holder} className={className}>
      {children}
    </div>
  );
}
