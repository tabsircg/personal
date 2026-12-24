"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Letters } from "./letters";

const GREETING = "I'm";
const NAME = "Tabsir,";
const ROLE = "a full-stack developer.";

const REST_WEIGHT = 700;
const PEAK_WEIGHT = 900;
const REACH_IN_EMS = 2.6;

interface IntroTitleProps {
  underline: ReactNode;
}

export function IntroTitle({ underline }: IntroTitleProps) {
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = title.current;
    const canReact = matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!heading || !canReact) return;

    const cells = Array.from(
      heading.querySelectorAll<HTMLElement>(".home__letter"),
    );
    let frame = 0;

    const weigh = (x: number, y: number) => {
      const reach =
        parseFloat(getComputedStyle(heading).fontSize) * REACH_IN_EMS;
      const distances = cells.map((cell) => {
        const box = cell.getBoundingClientRect();
        return Math.hypot(
          x - box.left - box.width / 2,
          y - box.top - box.height / 2,
        );
      });

      cells.forEach((cell, index) => {
        const closeness = Math.max(0, 1 - distances[index] / reach);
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

    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", follow);
    };
  }, []);

  return (
    <h1 ref={title}>
      <span className="home__spoken">{`${GREETING} ${NAME} ${ROLE}`}</span>
      <span className="home__line" aria-hidden="true">
        <Letters text={GREETING} />
        <img
          className="home__photo"
          src="/headshot.webp"
          alt=""
          width={72}
          height={72}
        />
        <Letters text={NAME} startIndex={GREETING.length + 1} />
      </span>
      <span className="home__line" aria-hidden="true">
        <Letters text={ROLE} startIndex={GREETING.length + NAME.length + 1} />
        {underline}
      </span>
    </h1>
  );
}
