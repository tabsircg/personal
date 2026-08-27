import type { ToyMount } from "./types";
import { readAccent } from "./accent";

type Props = Record<string, never>;

const YARD_W = 1920;
const YARD_H = 1080;

const WALL_LEFT = 42 / YARD_W;
const WALL_RIGHT = 1878 / YARD_W;
const CEILING = 26 / YARD_H;
const FLOOR_INSET = 10;
const SCATTER_INSET = 50 / YARD_W;
const SCATTER_SPAN = 1800 / YARD_W;
const SCATTER_SPREAD = 220 / YARD_W;
const DROP_MIN = 0.2;
const DROP_SPREAD = 0.5;
const DROP_STAGGER = 0.3;
const GRAVITY = 2400 / YARD_H;
const CRATE_GAP = 7;
const SEPARATION_PASSES = 8;
const SETTLE_EPS = 0.08;
const SETTLE_FRAMES = 45;

type State = {
  el: HTMLElement;
  w: number;
  h: number;
  m: number;
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  tilt: number;
};

type Drag = { s: State; ox: number; oy: number; pointerId: number };

export const mountSkillsCrates: ToyMount<Props> = (root) => {
  const accent = readAccent(root);
  let dead = false;
  let raf: number | null = null;
  let offscreen = false;
  let arrived = false;
  let last = performance.now();
  let loop: ((now: number) => void) | null = null;
  let drag: Drag | null = null;
  let st: State[] = [];
  let calm = 0;

  const yard = root.querySelector<HTMLElement>('[data-ref="yard"]');
  const stage = root.querySelector<HTMLElement>('[data-ref="stage"]');
  const reshuffleBtn = root.querySelector<HTMLElement>(
    '[data-action="reshuffle"]',
  );
  const crateElements = root.querySelectorAll<HTMLElement>("[data-crate]");

  if (!yard || crateElements.length === 0) {
    return { destroy() {} };
  }

  let yardW = yard.clientWidth;
  let yardH = yard.clientHeight;
  let bandTop = 0;
  let reachTop = 0;

  const measureYard = () => {
    yardW = yard.clientWidth;
    yardH = yard.clientHeight;
    bandTop = Math.max(0, yardH - (stage?.clientHeight ?? yardH));
    reachTop = Math.max(
      yardH * CEILING,
      root.getBoundingClientRect().top - yard.getBoundingClientRect().top,
    );
    for (const s of st) {
      s.w = s.el.offsetWidth;
      s.h = s.el.offsetHeight;
      s.m = s.w * s.h;
    }
  };

  const pt = (e: PointerEvent) => {
    const r = yard.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const place = (s: State) => {
    const lean = Math.max(-5, Math.min(5, s.vx * 0.004));
    s.el.style.transform = `translate3d(${s.x}px,${s.y}px,0) rotate(${s.tilt + lean}deg)`;
  };

  const scatter = () => {
    const ceiling = yardH * CEILING;
    const headroom = Math.max(0, bandTop - ceiling);
    st.forEach((s, i) => {
      const span = Math.max(0, yardW * SCATTER_SPAN - s.w);
      const stagger = st.length > 1 ? i / (st.length - 1) : 0;
      const lift =
        headroom *
        (DROP_MIN + Math.random() * DROP_SPREAD + stagger * DROP_STAGGER);
      s.x = yardW * SCATTER_INSET + Math.random() * span;
      s.y = Math.max(ceiling, bandTop - lift);
      s.vx = (Math.random() - 0.5) * yardW * SCATTER_SPREAD;
      s.vy = 0;
    });
  };

  const grab = (s: State, e: PointerEvent) => {
    e.preventDefault();
    const p = pt(e);
    drag = { s, ox: p.x - s.x, oy: p.y - s.y, pointerId: e.pointerId };
    poke();
    yard.setPointerCapture(e.pointerId);
    s.vx = 0;
    s.vy = 0;
    s.el.style.zIndex = "4";
    s.el.style.cursor = "grabbing";
    s.el.style.outline = `2px solid ${accent}`;
    s.el.style.outlineOffset = "3px";
  };

  const yardMove = (e: PointerEvent) => {
    if (!drag) return;
    const p = pt(e);
    const s = drag.s;
    const nx = Math.max(
      yardW * WALL_LEFT,
      Math.min(yardW * WALL_RIGHT - s.w, p.x - drag.ox),
    );
    const ny = Math.max(
      reachTop,
      Math.min(yardH - FLOOR_INSET - s.h, p.y - drag.oy),
    );
    s.vx = s.vx * 0.4 + (nx - s.x) * 60 * 0.6;
    s.vy = s.vy * 0.4 + (ny - s.y) * 60 * 0.6;
    s.x = nx;
    s.y = ny;
  };

  const yardUp = () => {
    if (!drag) return;
    if (yard.hasPointerCapture(drag.pointerId)) {
      yard.releasePointerCapture(drag.pointerId);
    }
    drag.s.el.style.zIndex = "2";
    drag.s.el.style.cursor = "grab";
    drag.s.el.style.outline = "none";
    drag = null;
  };

  const reshuffle = () => {
    if (!st.length) return;
    scatter();
    poke();
  };

  const boot = () => {
    if (dead) return;

    st = Array.from(crateElements).map((el) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      return {
        el,
        w,
        h,
        m: w * h,
        x: 0,
        y: 0,
        px: 0,
        py: 0,
        vx: 0,
        vy: 0,
        tilt: (Math.random() - 0.5) * 4,
      };
    });

    measureYard();
    scatter();

    const tick = (now: number) => {
      if (dead) return;
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;

      const floor = yardH - FLOOR_INSET;
      const left = yardW * WALL_LEFT;
      const right = yardW * WALL_RIGHT;
      const ceiling = yardH * CEILING;
      const gravity = yardH * GRAVITY;

      for (const s of st) {
        if (drag && drag.s === s) continue;
        s.vy += gravity * dt;
        s.vx *= 0.999;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }

      for (let it = 0; it < SEPARATION_PASSES; it++) {
        for (let i = 0; i < st.length; i++) {
          for (let j = i + 1; j < st.length; j++) {
            const a = st[i];
            const c = st[j];
            const ox =
              Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x) + CRATE_GAP;
            const oy =
              Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y) + CRATE_GAP;
            if (ox <= 0 || oy <= 0) continue;

            const tm = a.m + c.m;
            const aw = drag && drag.s === a ? 0 : c.m / tm;
            const cw = drag && drag.s === c ? 0 : a.m / tm;

            if (ox < oy) {
              const dir = a.x + a.w / 2 < c.x + c.w / 2 ? -1 : 1;
              a.x += dir * ox * aw;
              c.x -= dir * ox * cw;
              const rv = a.vx - c.vx;
              if (rv * dir < 0) {
                const imp = rv * 0.6;
                a.vx -= imp * aw * 2 * 0.55;
                c.vx += imp * cw * 2 * 0.55;
              }
            } else {
              const dir = a.y + a.h / 2 < c.y + c.h / 2 ? -1 : 1;
              a.y += dir * oy * aw;
              c.y -= dir * oy * cw;
              const rv = a.vy - c.vy;
              if (rv * dir < 0) {
                const imp = rv * 0.6;
                a.vy -= imp * aw * 2 * 0.7;
                c.vy += imp * cw * 2 * 0.7;
              }
              a.vx *= 0.97;
              c.vx *= 0.97;
            }
          }
        }
      }

      for (const s of st) {
        if (drag && drag.s === s) {
          place(s);
          continue;
        }
        if (s.x < left) {
          s.x = left;
          s.vx *= -0.3;
        }
        if (s.x + s.w > right) {
          s.x = right - s.w;
          s.vx *= -0.3;
        }
        if (s.y < ceiling) {
          s.y = ceiling;
          s.vy *= -0.3;
        }
        if (s.y + s.h > floor) {
          s.y = floor - s.h;
          s.vy *= -0.26;
          s.vx *= 0.94;
          if (Math.abs(s.vy) < 40) s.vy = 0;
        }
        place(s);
      }

      let stir = 0;
      for (const s of st) {
        stir = Math.max(stir, Math.abs(s.x - s.px) + Math.abs(s.y - s.py));
        s.px = s.x;
        s.py = s.y;
      }
      calm = drag || stir > SETTLE_EPS ? 0 : calm + 1;
      raf = calm < SETTLE_FRAMES ? requestAnimationFrame(tick) : null;
    };

    loop = tick;
  };

  const run = () => {
    if (dead || offscreen || !arrived || !loop || raf !== null) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };

  const poke = () => {
    calm = 0;
    run();
  };

  const handleCratePointerDown = (e: PointerEvent, s: State) => {
    grab(s, e);
  };

  yard.addEventListener("pointermove", yardMove);
  yard.addEventListener("pointerup", yardUp);
  yard.addEventListener("pointerleave", yardUp);
  yard.addEventListener("pointercancel", yardUp);

  const crateListeners: Array<{
    el: HTMLElement;
    handler: (e: PointerEvent) => void;
  }> = [];
  crateElements.forEach((el, i) => {
    const handler = (e: PointerEvent) => {
      if (st[i]) handleCratePointerDown(e, st[i]);
    };
    el.addEventListener("pointerdown", handler);
    crateListeners.push({ el, handler });
  });

  if (reshuffleBtn) {
    reshuffleBtn.addEventListener("click", reshuffle);
  }

  const resizeObserver = new ResizeObserver(() => {
    measureYard();
    poke();
  });
  resizeObserver.observe(yard);

  boot();

  return {
    play() {
      if (arrived) return;
      arrived = true;
      measureYard();
      scatter();
      run();
    },
    pause() {
      offscreen = true;
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    },
    resume() {
      offscreen = false;
      run();
    },
    destroy() {
      dead = true;
      if (raf !== null) cancelAnimationFrame(raf);
      resizeObserver.disconnect();

      yard.removeEventListener("pointermove", yardMove);
      yard.removeEventListener("pointerup", yardUp);
      yard.removeEventListener("pointerleave", yardUp);
      yard.removeEventListener("pointercancel", yardUp);

      crateListeners.forEach(({ el, handler }) => {
        el.removeEventListener("pointerdown", handler);
      });

      if (reshuffleBtn) {
        reshuffleBtn.removeEventListener("click", reshuffle);
      }
    },
  };
};
