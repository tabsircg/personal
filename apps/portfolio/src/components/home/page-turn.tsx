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
import { copyPage, sheetBelow, sketchPage } from "./page-copy";
import { curlFor, type Curl, type TurnDirection } from "./paper-curl";

const ARRIVAL_LIMIT_MS = 5000;
const IDLE_LIMIT_MS = 2000;
const IDLE_DELAY_MS = 300;
const HEADING_GAP = 32;
const CLOSE_ENOUGH = 24;

type TurnTo = (href: string) => void;

const TurnContext = createContext<TurnTo>(() => undefined);

export const useTurnTo = () => useContext(TurnContext);

const nextFrame = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve());
  });

const afterPaint = async () => {
  await nextFrame();
  await new Promise((resolve) => setTimeout(resolve));
};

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

const whenIdle = (task: () => void) => {
  if (!("requestIdleCallback" in window)) {
    const timer = setTimeout(task, IDLE_DELAY_MS);
    return () => clearTimeout(timer);
  }
  const request = requestIdleCallback(task, { timeout: IDLE_LIMIT_MS });
  return () => cancelIdleCallback(request);
};

const isOnScreen = (element: HTMLElement) => {
  const { top, bottom } = element.getBoundingClientRect();
  const middle = (top + bottom) / 2;
  return middle > 0 && middle < window.innerHeight;
};

const holdVideos = () => {
  const held = new Set<HTMLVideoElement>();
  const hold = (video: HTMLVideoElement) => {
    if (!video.muted) return;
    held.add(video);
    video.pause();
  };
  const handlePlay = ({ target }: Event) => {
    if (target instanceof HTMLVideoElement) hold(target);
  };

  document.querySelectorAll("video").forEach((video) => {
    if (!video.paused) hold(video);
  });
  document.addEventListener("play", handlePlay, { capture: true });

  return () => {
    document.removeEventListener("play", handlePlay, { capture: true });
    held.forEach((video) => {
      if (isOnScreen(video)) video.play().catch(() => {});
    });
  };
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
  const waiting = useRef<(() => void)[]>([]);
  const turning = useRef(false);
  const spots = useRef(new Map<string, number>());

  const announceArrival = useCallback(() => {
    waiting.current.forEach((arrive) => arrive());
    waiting.current = [];
  }, []);

  useLayoutEffect(() => {
    shown.current = pathname;
    announceArrival();
  }, [announceArrival, pathname]);

  useEffect(() => {
    if (wantsStillness()) return;
    const prepare = () => {
      curlFor(sheetBelow(stubHeight()));
    };
    let cancel = whenIdle(prepare);
    const handleResize = () => {
      cancel();
      cancel = whenIdle(prepare);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancel();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const arrival = useCallback(
    () =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, ARRIVAL_LIMIT_MS);
        waiting.current.push(() => {
          clearTimeout(timer);
          resolve();
        });
      }),
    [],
  );

  const turn = useCallback(
    async (direction: TurnDirection, change: () => void | Promise<void>) => {
      const current = page.current;
      if (!current || turning.current || wantsStillness()) return change();

      turning.current = true;
      let releaseVideos: (() => void) | null = null;
      let curl: Curl | null = null;
      let hasChanged = false;
      const changeOnce = () => {
        hasChanged = true;
        return change();
      };

      try {
        releaseVideos = holdVideos();
        const sheet = sheetBelow(stubHeight());
        curl = curlFor(sheet);
        curl.lay(direction, copyPage(current, sheet));
        document.documentElement.dataset.turned = "true";
        await afterPaint();
        if (direction === "forward") curl.print(sketchPage(current, sheet));
        await changeOnce();
        if (direction === "backward") curl.print(sketchPage(current, sheet));
        await nextFrame();
        await curl.settle();
      } catch (error) {
        reportError(error);
        if (!hasChanged) await changeOnce();
      } finally {
        curl?.remove();
        releaseVideos?.();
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
      if (path === shown.current) return announceArrival();
      if (!order.includes(path)) return;

      spots.current.set(shown.current, window.scrollY);
      void turn(directionTo(path), async () => {
        await arrival();
        jumpTo(spots.current.get(path) ?? 0);
      });
    };

    window.addEventListener("popstate", handleHistory, { capture: true });
    return () =>
      window.removeEventListener("popstate", handleHistory, { capture: true });
  }, [announceArrival, arrival, directionTo, order, turn]);

  return (
    <TurnContext value={turnTo}>
      {header}
      <div ref={page} className="home__page">
        {children}
      </div>
    </TurnContext>
  );
}
