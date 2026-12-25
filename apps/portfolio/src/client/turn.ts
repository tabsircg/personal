import { copyPage, sheetBelow, sketchPage } from "./page-copy";
import { curlFor, type Curl, type TurnDirection } from "./paper-curl";
import { wantsStillness, type Setup } from "./setup";
import { playSound } from "./sound";
import { whenIdle } from "./when-idle";

const ARRIVAL_LIMIT_MS = 5000;
const HEADING_GAP = 32;
const CLOSE_ENOUGH = 24;
const BUNDLED = "[src^='/assets/'], link[rel=stylesheet][href^='/assets/']";
const PAGE_META = "meta[name], meta[property], link[rel=canonical]";

const nextFrame = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve());
  });

const afterPaint = async () => {
  await nextFrame();
  await new Promise((resolve) => setTimeout(resolve));
};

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

const bundleOf = (source: Document) =>
  Array.from(
    source.querySelectorAll(BUNDLED),
    (asset) => asset.getAttribute("src") ?? asset.getAttribute("href"),
  ).join();

const fetched = new Map<string, Promise<Document>>();

const requestPage = async (path: string) => {
  const response = await fetch(path, {
    signal: AbortSignal.timeout(ARRIVAL_LIMIT_MS),
  });
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  const incoming = new DOMParser().parseFromString(
    await response.text(),
    "text/html",
  );
  if (bundleOf(incoming) !== bundleOf(document)) {
    throw new Error(`${path} needs a full load`);
  }
  return incoming;
};

const loadPage = (path: string) => {
  const known = fetched.get(path);
  if (known) return known;
  const loading = requestPage(path);
  loading.catch(() => fetched.delete(path));
  fetched.set(path, loading);
  return loading;
};

const opensElsewhere = (event: MouseEvent) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

const turnLinkOf = ({ target }: Event) =>
  target instanceof Element
    ? target.closest<HTMLAnchorElement>("a[data-turn]")
    : null;

export const startTurning = (setups: Setup[]) => {
  const home = document.querySelector<HTMLElement>(".home");
  const page = document.querySelector<HTMLElement>(".home__page");
  if (!home || !page) return;

  const order = home.dataset.order?.split(" ") ?? [];
  const spots = new Map<string, number>();
  let shown = window.location.pathname;
  let isTurning = false;
  let visit = new AbortController();

  const openPage = () => {
    visit = new AbortController();
    setups.forEach((setup) => setup(page, visit.signal));
  };

  const showPage = (path: string, incoming: Document) => {
    visit.abort();
    const arrived = incoming.querySelector(".home__page")?.cloneNode(true);
    page.replaceChildren(...(arrived?.childNodes ?? []));
    document.head
      .querySelectorAll(PAGE_META)
      .forEach((element) => element.remove());
    document.head.append(
      ...Array.from(incoming.head.querySelectorAll(PAGE_META), (element) =>
        element.cloneNode(true),
      ),
    );
    document.title = incoming.title;
    shown = path;

    const title = page.querySelector("h1");
    title?.setAttribute("tabindex", "-1");
    title?.focus({ preventScroll: true });
  };

  const turn = async (
    direction: TurnDirection,
    change: () => void | Promise<void>,
  ) => {
    if (isTurning || wantsStillness()) return change();

    isTurning = true;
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
      curl.lay(direction, copyPage(page, sheet));
      document.documentElement.dataset.turned = "true";
      await afterPaint();
      if (direction === "forward") curl.print(sketchPage(page, sheet));
      await changeOnce();
      if (direction === "backward") curl.print(sketchPage(page, sheet));
      await nextFrame();
      playSound(`turn-${direction}`, curl.elapsed());
      await curl.settle();
    } catch (error) {
      reportError(error);
      if (!hasChanged) await changeOnce();
    } finally {
      curl?.remove();
      releaseVideos?.();
      isTurning = false;
    }
  };

  const rankOf = (path: string) => {
    const rank = order.indexOf(path);
    return rank < 0 ? order.length : rank;
  };

  const directionTo = (path: string, isEarlier: boolean): TurnDirection => {
    const distance = rankOf(path) - rankOf(shown);
    if (distance) return distance < 0 ? "backward" : "forward";
    return isEarlier ? "backward" : "forward";
  };

  const turnTo = (link: HTMLAnchorElement) => {
    const { pathname: path, hash, href } = link;
    if (isTurning) return;

    if (path === shown) {
      const top = spotOf(hash);
      const distance = top - window.scrollY;
      if (Math.abs(distance) < CLOSE_ENOUGH) return;
      void turn(distance > 0 ? "forward" : "backward", () => jumpTo(top));
      return;
    }

    spots.set(shown, window.scrollY);
    void turn(directionTo(path, link.rel === "prev"), async () => {
      try {
        const incoming = await loadPage(path);
        history.pushState(null, "", href);
        showPage(path, incoming);
        jumpTo(spotOf(hash));
        openPage();
      } catch {
        window.location.assign(href);
      }
    });
  };

  const returnTo = (path: string) => {
    if (path === shown) return;
    spots.set(shown, window.scrollY);
    void turn(directionTo(path, true), async () => {
      try {
        showPage(path, await loadPage(path));
        jumpTo(spots.get(path) ?? 0);
        openPage();
      } catch {
        window.location.reload();
      }
    });
  };

  document.addEventListener("click", (event) => {
    const link = turnLinkOf(event);
    if (!link || event.defaultPrevented || opensElsewhere(event)) return;
    event.preventDefault();
    turnTo(link);
  });
  ["pointerover", "focusin"].forEach((intent) =>
    document.addEventListener(intent, (event) => {
      const link = turnLinkOf(event);
      if (link && link.pathname !== shown) {
        loadPage(link.pathname).catch(() => {});
      }
    }),
  );
  window.addEventListener("pageshow", () => {
    history.scrollRestoration = "manual";
  });
  window.addEventListener("pagehide", () => {
    history.scrollRestoration = "auto";
  });
  window.addEventListener("popstate", () => returnTo(window.location.pathname));

  if (!wantsStillness()) {
    const prepare = () => {
      curlFor(sheetBelow(stubHeight()));
    };
    let cancel = whenIdle(prepare);
    window.addEventListener("resize", () => {
      cancel();
      cancel = whenIdle(prepare);
    });
  }
  openPage();
};
