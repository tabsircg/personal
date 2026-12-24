"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from "react";
import {
  createCurl,
  takeSheet,
  type Curl,
  type Sheet,
  type TurnDirection,
} from "./paper-curl";

const ARRIVAL_LIMIT_MS = 5000;
const HEADING_GAP = 32;
const CLOSE_ENOUGH = 24;

type TurnTo = (href: string) => void;

const TurnContext = createContext<TurnTo>(() => undefined);

export const useTurnTo = () => useContext(TurnContext);

const nextFrame = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve());
  });

const wantsStillness = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

const stubHeight = () =>
  document.querySelector<HTMLElement>(".home__stub")?.offsetHeight ?? 0;

const spotOf = (hash: string) => {
  const target = hash ? document.getElementById(hash.slice(1)) : null;
  if (!target) return 0;
  const top = target.getBoundingClientRect().top + window.scrollY;
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(limit, top - stubHeight() - HEADING_GAP));
};

const jumpTo = (top: number) => window.scrollTo({ top, behavior: "instant" });

const cover = (sheet: Sheet) => {
  const layer = document.createElement("div");
  layer.className = "curl curl--under";
  layer.style.top = `${sheet.top}px`;
  layer.append(sheet.node);
  document.querySelector(".home")?.append(layer);
  return layer;
};

interface PageTurnProps {
  order: string[];
  header: ReactNode;
  children: ReactNode;
}

export function PageTurn({ order, header, children }: PageTurnProps) {
  const router = useRouter();
  const pathname = usePathname();
  const page = useRef<HTMLDivElement>(null);
  const shown = useRef(pathname);
  const arrive = useRef<(() => void) | null>(null);
  const turning = useRef(false);
  const spots = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    shown.current = pathname;
    arrive.current?.();
    arrive.current = null;
  }, [pathname]);

  const arrival = useCallback(
    () =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, ARRIVAL_LIMIT_MS);
        arrive.current = () => {
          clearTimeout(timer);
          resolve();
        };
      }),
    [],
  );

  const turn = useCallback(
    async (direction: TurnDirection, change: () => void | Promise<void>) => {
      const sheet = page.current;
      if (!sheet || turning.current || wantsStillness()) return change();

      turning.current = true;
      document.documentElement.dataset.turned = "true";
      let old: HTMLElement | null = null;
      let curl: Curl | null = null;

      try {
        if (direction === "forward") {
          curl = createCurl(takeSheet(sheet, stubHeight()));
          curl.lay(direction);
          await change();
        } else {
          old = cover(takeSheet(sheet, stubHeight()));
          await change();
          curl = createCurl(takeSheet(sheet, stubHeight()));
          curl.lay(direction);
        }
        await nextFrame();
        await curl.play(direction);
      } finally {
        curl?.remove();
        old?.remove();
        turning.current = false;
      }
    },
    [],
  );

  const directionTo = useCallback(
    (path: string): TurnDirection =>
      order.indexOf(path) < order.indexOf(shown.current)
        ? "backward"
        : "forward",
    [order],
  );

  const turnTo = useCallback<TurnTo>(
    (href) => {
      const { pathname: path, hash } = new URL(href, "https://page.local");
      if (turning.current) return;

      if (path === shown.current) {
        const top = spotOf(hash);
        const distance = top - window.scrollY;
        if (Math.abs(distance) < CLOSE_ENOUGH) return;
        void turn(distance > 0 ? "forward" : "backward", () => jumpTo(top));
        return;
      }

      spots.current.set(shown.current, window.scrollY);
      void turn(directionTo(path), async () => {
        const arrived = arrival();
        router.push(href, { scroll: false });
        await arrived;
        jumpTo(spotOf(hash));
      });
    },
    [arrival, directionTo, router, turn],
  );

  useEffect(() => {
    const handleHistory = () => {
      const path = window.location.pathname;
      if (path === shown.current || !order.includes(path)) return;

      spots.current.set(shown.current, window.scrollY);
      void turn(directionTo(path), async () => {
        await arrival();
        jumpTo(spots.current.get(path) ?? 0);
      });
    };

    window.addEventListener("popstate", handleHistory, { capture: true });
    return () =>
      window.removeEventListener("popstate", handleHistory, { capture: true });
  }, [arrival, directionTo, order, turn]);

  return (
    <TurnContext value={turnTo}>
      {header}
      <div ref={page} className="home__page">
        {children}
      </div>
    </TurnContext>
  );
}
