const MIN_DWELL_MS = 1000;
const IDLE_AFTER_MS = 15000;
const INPUT_THROTTLE_MS = 1000;

const INPUT_EVENTS = [
  "pointerdown",
  "pointermove",
  "keydown",
  "wheel",
  "touchstart",
  "touchmove",
  "scroll",
] as const;

export type DwellReporter = {
  focus: (id: string | null, index: number) => void;
  destroy: () => void;
};

export function createDwellReporter(
  root: Element,
  eventName: string,
  idKey: string,
  minMs: number = MIN_DWELL_MS,
): DwellReporter {
  let id: string | null = null;
  let index = 0;
  let since = 0;
  let onScreen = false;
  let idle = false;
  let lastInput = 0;
  let idleTimer = 0;

  const counting = () =>
    onScreen && !idle && document.visibilityState === "visible";

  const flush = () => {
    if (id === null || since === 0) return;
    const elapsed = Math.round(performance.now() - since);
    since = 0;
    if (elapsed < minMs) return;
    if (typeof window.cgd !== "function") return;
    window.cgd(eventName, {
      [idKey]: id,
      index: String(index),
      dwell_ms: String(elapsed),
    });
  };

  const sync = () => {
    if (counting()) {
      if (id !== null && since === 0) since = performance.now();
    } else {
      flush();
    }
  };

  const goIdle = () => {
    idle = true;
    sync();
  };

  const armIdle = () => {
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(goIdle, IDLE_AFTER_MS);
  };

  const onInput = () => {
    const now = performance.now();
    if (!idle && now - lastInput < INPUT_THROTTLE_MS) return;
    lastInput = now;
    if (idle) {
      idle = false;
      sync();
    }
    armIdle();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);
      sync();
    },
    { rootMargin: "0px", threshold: 0 },
  );
  observer.observe(root);

  INPUT_EVENTS.forEach((type) =>
    window.addEventListener(type, onInput, { passive: true }),
  );
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pagehide", flush);
  armIdle();

  return {
    focus(next, nextIndex) {
      if (next === id) return;
      flush();
      id = next;
      index = nextIndex;
      since = next !== null && counting() ? performance.now() : 0;
    },
    destroy() {
      flush();
      window.clearTimeout(idleTimer);
      observer.disconnect();
      INPUT_EVENTS.forEach((type) => window.removeEventListener(type, onInput));
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pagehide", flush);
    },
  };
}
