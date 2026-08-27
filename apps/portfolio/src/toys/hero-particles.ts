import type { ToyMount } from "./types";
import { readAccent } from "./accent";

type Props = Record<string, never>;

const WORDMARK = "TABSIR";
const WORDMARK_PROBE_SIZE = 100;
const WORDMARK_WIDTH_FILL = 0.82;
const WORDMARK_MIN_SIZE = 56;
const WORDMARK_MAX_SIZE = 250;

const SAMPLE_STEP_RATIO = 0.024;
const SAMPLE_STEP_MIN = 3;
const ALPHA_THRESHOLD = 128;

const DUST_COUNT = 240;
const MOUSE_RADIUS_RATIO = 0.073;
const MOUSE_FORCE = 9;
const HOME_PULL = 0.06;
const DAMPING = 0.82;

const TIER_ALPHAS = [0.95, 0.8, 0.35];
const TIER_SIZES = [0.5, 0.4, 0.63];

const WOBBLE = 1.3;

type Particle = {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  ph: number;
  tier: number;
};

type Mote = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  s: number;
  a: number;
  ph: number;
};

export const mountHeroParticles: ToyMount<Props> = (root) => {
  const accent = readAccent(root);
  let dead = false;
  let raf: number | null = null;
  let offscreen = false;
  let loop: ((t: number) => void) | null = null;
  const fm = { x: -9000, y: -9000 };

  let W = 0;
  let H = 0;
  let step = 6;
  let ps: Particle[] = [];
  let dust: Mote[] = [];
  const cols = [accent, "#DFE6E4", accent];

  const cleanup = () => {
    if (raf !== null) {
      cancelAnimationFrame(raf);
      raf = null;
    }
  };

  const mount = async () => {
    for (let i = 0; i < 300; i++) {
      const found = root.querySelector<HTMLCanvasElement>(
        '[data-ref="field2Canvas"]',
      );
      if (found) break;
      await new Promise((r) => requestAnimationFrame(r));
    }

    const cv = root.querySelector<HTMLCanvasElement>(
      '[data-ref="field2Canvas"]',
    );
    if (!cv || dead) return;

    try {
      await document.fonts.load(`${WORDMARK_PROBE_SIZE}px Anton`, WORDMARK);
      await document.fonts.ready;
    } catch (e) {}

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const off = document.createElement("canvas");
    const octx = off.getContext("2d", { willReadFrequently: true });
    if (!octx) return;

    const markCenter = () => {
      const mark = root.querySelector<HTMLElement>('[data-ref="mark"]');
      const box = cv.getBoundingClientRect();
      if (!mark || !box.height) return H * 0.24;
      const b = mark.getBoundingClientRect();
      return ((b.top + b.bottom) / 2 - box.top) * (H / box.height);
    };

    const build = () => {
      const box = cv.getBoundingClientRect();
      const w = Math.max(1, Math.round(box.width));
      const h = Math.max(1, Math.round(box.height));
      if (w === W && h === H && ps.length) return;

      W = w;
      H = h;
      cv.width = W;
      cv.height = H;
      off.width = W;
      off.height = H;

      octx.font = `${WORDMARK_PROBE_SIZE}px Anton, sans-serif`;
      const probe = octx.measureText(WORDMARK);
      const glyphH =
        (probe.actualBoundingBoxAscent + probe.actualBoundingBoxDescent) /
        WORDMARK_PROBE_SIZE;
      const glyphW = probe.width / WORDMARK_PROBE_SIZE;

      const ghost = root.querySelector<HTMLElement>(".hero__ghost");
      let size: number;
      let baseline: number;
      let centerX = W / 2;
      if (ghost) {
        size =
          parseFloat(getComputedStyle(ghost).fontSize) || WORDMARK_MIN_SIZE;
        const anchor = document.createElement("span");
        anchor.style.display = "inline-block";
        anchor.style.height = "0";
        ghost.appendChild(anchor);
        const anchorY = anchor.getBoundingClientRect().y;
        const ghostBox = ghost.getBoundingClientRect();
        anchor.remove();
        baseline = (anchorY - box.top) * (H / box.height);
        centerX =
          (ghostBox.left + ghostBox.width / 2 - box.left) * (W / box.width);
      } else {
        const mark = root.querySelector<HTMLElement>('[data-ref="mark"]');
        const markH = mark ? mark.getBoundingClientRect().height : H * 0.3;
        size = Math.min(
          WORDMARK_MAX_SIZE,
          Math.max(
            WORDMARK_MIN_SIZE,
            Math.min(markH / glyphH, (W * WORDMARK_WIDTH_FILL) / glyphW),
          ),
        );
        const inkLift =
          (probe.actualBoundingBoxAscent - probe.actualBoundingBoxDescent) /
          2 /
          WORDMARK_PROBE_SIZE;
        baseline = markCenter() + inkLift * size;
      }

      octx.clearRect(0, 0, W, H);
      octx.fillStyle = "#fff";
      octx.font = `${size}px Anton, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "alphabetic";
      octx.fillText(WORDMARK, centerX, baseline);

      step = Math.max(SAMPLE_STEP_MIN, Math.round(size * SAMPLE_STEP_RATIO));

      const img = octx.getImageData(0, 0, W, H).data;
      const R = Math.random;
      ps = [];

      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (img[(y * W + x) * 4 + 3] > ALPHA_THRESHOLD) {
            ps.push({
              hx: x,
              hy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              ph: R() * 6.283,
              tier: R() < 0.62 ? 0 : R() < 0.78 ? 1 : 2,
            });
          }
        }
      }

      dust = Array.from({ length: DUST_COUNT }, () => ({
        x: R() * W,
        y: R() * H,
        vx: (R() - 0.5) * 0.18,
        vy: (R() - 0.5) * 0.14,
        s: R() < 0.8 ? 1.4 : 2.2,
        a: 0.05 + R() * 0.13,
        ph: R() * 6.283,
      }));
    };

    const tick = (t: number) => {
      if (dead) return;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#AECBC0";

      for (const d of dust) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x += W;
        else if (d.x > W) d.x -= W;
        if (d.y < 0) d.y += H;
        else if (d.y > H) d.y -= H;
        ctx.globalAlpha = d.a * (0.7 + 0.3 * Math.sin(t * 0.001 + d.ph));
        ctx.fillRect(d.x, d.y, d.s, d.s);
      }

      ctx.globalAlpha = 1;
      const radius = W * MOUSE_RADIUS_RATIO;
      const radius2 = radius * radius;

      for (const p of ps) {
        let ax = (p.hx - p.x) * HOME_PULL;
        let ay = (p.hy - p.y) * HOME_PULL;
        const dx = p.x - fm.x;
        const dy = p.y - fm.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < radius2) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / radius) * MOUSE_FORCE;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
        p.vx = (p.vx + ax) * DAMPING;
        p.vy = (p.vy + ay) * DAMPING;
        p.x += p.vx;
        p.y += p.vy;
      }

      for (let tier = 0; tier < 3; tier++) {
        ctx.fillStyle = cols[tier];
        ctx.globalAlpha = TIER_ALPHAS[tier];
        const s = step * TIER_SIZES[tier];
        const h = s / 2;
        for (const p of ps) {
          if (p.tier !== tier) continue;
          const wx = Math.sin(t * 0.0013 + p.ph) * WOBBLE;
          const wy = Math.cos(t * 0.0011 + p.ph) * WOBBLE;
          ctx.fillRect(p.x + wx - h, p.y + wy - h, s, s);
        }
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    build();
    resizeObserver.observe(cv);

    loop = tick;
    if (!offscreen) raf = requestAnimationFrame(tick);
    rebuild = build;
    root.dataset.fieldLive = "true";
  };

  let rebuild: (() => void) | null = null;
  let resizePending = false;

  const resizeObserver = new ResizeObserver(() => {
    if (resizePending || !rebuild) return;
    resizePending = true;
    requestAnimationFrame(() => {
      resizePending = false;
      if (!dead && rebuild) rebuild();
    });
  });

  const aim = (clientX: number, clientY: number) => {
    const cv = root.querySelector<HTMLCanvasElement>(
      '[data-ref="field2Canvas"]',
    );
    if (!cv) return;

    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return;

    fm.x = ((clientX - r.left) / r.width) * W;
    fm.y = ((clientY - r.top) / r.height) * H;
  };

  const move = (e: PointerEvent) => aim(e.clientX, e.clientY);

  const graze = (e: TouchEvent) => {
    const touch = e.touches[0];
    if (touch) aim(touch.clientX, touch.clientY);
  };

  const leave = () => {
    fm.x = -9000;
    fm.y = -9000;
  };

  root.addEventListener("pointermove", move, { passive: true });
  root.addEventListener("pointerleave", leave);
  root.addEventListener("touchstart", graze, { passive: true });
  root.addEventListener("touchmove", graze, { passive: true });
  root.addEventListener("touchend", leave, { passive: true });
  root.addEventListener("touchcancel", leave, { passive: true });

  dead = false;
  mount();

  return {
    pause() {
      offscreen = true;
      cleanup();
    },
    resume() {
      offscreen = false;
      if (loop && raf === null && !dead) raf = requestAnimationFrame(loop);
    },
    destroy() {
      dead = true;
      cleanup();
      resizeObserver.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("touchstart", graze);
      root.removeEventListener("touchmove", graze);
      root.removeEventListener("touchend", leave);
      root.removeEventListener("touchcancel", leave);
    },
  };
};
