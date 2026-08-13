import type { ToyMount } from "./types";
import { readAccent } from "./accent";

type Props = Record<string, never>;

type State = {
  el: HTMLElement;
  name: string;
  tier: string;
  note: string;
  w: number;
  h: number;
  m: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  tilt: number;
  rot: number;
};

type Drag = { s: State; ox: number; oy: number };

export const mountSkillsCrates: ToyMount<Props> = (root) => {
  const accent = readAccent(root);
  let dead = false;
  let raf: number | null = null;
  let offscreen = false;
  let loop: ((now: number) => void) | null = null;
  let drag: Drag | null = null;
  let st: State[] = [];

  const yard = root.querySelector<HTMLElement>('[data-ref="yard"]');
  const readout = root.querySelector<HTMLElement>('[data-ref="readout"]');
  const reshuffleBtn = root.querySelector<HTMLElement>(
    '[data-action="reshuffle"]',
  );
  const crateElements = root.querySelectorAll<HTMLElement>("[data-crate]");

  if (!yard || !readout || crateElements.length === 0) {
    return { destroy() {} };
  }

  const pt = (e: PointerEvent) => {
    const r = yard.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * 1920,
      y: ((e.clientY - r.top) / r.height) * 1080,
    };
  };

  const place = (s: State) => {
    const lean = Math.max(-5, Math.min(5, s.vx * 0.004));
    s.el.style.transform = `translate3d(${s.x}px,${s.y}px,0) rotate(${s.tilt + lean}deg)`;
  };

  const scatter = () => {
    st.forEach((s, i) => {
      s.x = 50 + Math.random() * (1800 - s.w);
      s.y = -140 - Math.random() * 700 - i * 40;
      s.vx = (Math.random() - 0.5) * 220;
      s.vy = 0;
    });
  };

  const grab = (s: State, e: PointerEvent) => {
    e.preventDefault();
    const p = pt(e);
    drag = { s, ox: p.x - s.x, oy: p.y - s.y };
    s.vx = 0;
    s.vy = 0;
    s.el.style.zIndex = "4";
    s.el.style.cursor = "grabbing";
    s.el.style.outline = `2px solid ${accent}`;
    s.el.style.outlineOffset = "3px";
    readout.textContent = `${s.name} — ${s.tier} — ${s.note}`;
  };

  const yardMove = (e: PointerEvent) => {
    if (!drag) return;
    const p = pt(e);
    const s = drag.s;
    const nx = Math.max(42, Math.min(1878 - s.w, p.x - drag.ox));
    const ny = Math.max(26, Math.min(1006 - s.h, p.y - drag.oy));
    s.vx = s.vx * 0.4 + (nx - s.x) * 60 * 0.6;
    s.vy = s.vy * 0.4 + (ny - s.y) * 60 * 0.6;
    s.x = nx;
    s.y = ny;
  };

  const yardUp = () => {
    if (!drag) return;
    drag.s.el.style.zIndex = "2";
    drag.s.el.style.cursor = "grab";
    drag.s.el.style.outline = "none";
    drag = null;
  };

  const reshuffle = () => {
    if (!st.length) return;
    scatter();
    readout.textContent = `REDROPPED — ${st.length} UNITS INBOUND`;
  };

  const boot = () => {
    if (dead) return;

    const text = (el: HTMLElement, ref: string) =>
      el.querySelector<HTMLElement>(`[data-${ref}]`)?.textContent ?? "";

    st = Array.from(crateElements).map((el) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const m = w * h;
      return {
        el,
        name: text(el, "crate-name"),
        tier: el.dataset.tier ?? "",
        note: text(el, "crate-note"),
        w,
        h,
        m,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        tilt: (Math.random() - 0.5) * 4,
        rot: 0,
      };
    });

    scatter();

    const FLOOR = 1006;
    const L = 42;
    const RW = 1878;
    const CEIL = 26;
    const G = 2400;
    let last = performance.now();

    const tick = (now: number) => {
      if (dead) return;
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;

      for (const s of st) {
        if (drag && drag.s === s) continue;
        s.vy += G * dt;
        s.vx *= 0.999;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }

      for (let it = 0; it < 3; it++) {
        for (let i = 0; i < st.length; i++) {
          for (let j = i + 1; j < st.length; j++) {
            const a = st[i];
            const c = st[j];
            const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x);
            const oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y);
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
        if (s.x < L) {
          s.x = L;
          s.vx *= -0.3;
        }
        if (s.x + s.w > RW) {
          s.x = RW - s.w;
          s.vx *= -0.3;
        }
        if (s.y < CEIL) {
          s.y = CEIL;
          s.vy *= -0.3;
        }
        if (s.y + s.h > FLOOR) {
          s.y = FLOOR - s.h;
          s.vy *= -0.26;
          s.vx *= 0.94;
          if (Math.abs(s.vy) < 40) s.vy = 0;
        }
        place(s);
      }

      raf = requestAnimationFrame(tick);
    };

    loop = tick;
    if (!offscreen) raf = requestAnimationFrame(tick);
  };

  const handleCratePointerDown = (e: PointerEvent, s: State) => {
    grab(s, e);
  };

  yard.addEventListener("pointermove", yardMove);
  yard.addEventListener("pointerup", yardUp);
  yard.addEventListener("pointerleave", yardUp);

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

  boot();

  return {
    pause() {
      offscreen = true;
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    },
    resume() {
      offscreen = false;
      if (loop && raf === null && !dead) raf = requestAnimationFrame(loop);
    },
    destroy() {
      dead = true;
      if (raf !== null) cancelAnimationFrame(raf);

      yard.removeEventListener("pointermove", yardMove);
      yard.removeEventListener("pointerup", yardUp);
      yard.removeEventListener("pointerleave", yardUp);

      crateListeners.forEach(({ el, handler }) => {
        el.removeEventListener("pointerdown", handler);
      });

      if (reshuffleBtn) {
        reshuffleBtn.removeEventListener("click", reshuffle);
      }
    },
  };
};
