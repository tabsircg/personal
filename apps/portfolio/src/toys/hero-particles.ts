import type { ToyMount } from "./types";
import { readAccent } from "./accent";

type Props = Record<string, never>;

export const mountHeroParticles: ToyMount<Props> = (root) => {
  const accent = readAccent(root);
  let dead = false;
  let raf: number | null = null;
  let offscreen = false;
  let loop: ((t: number) => void) | null = null;
  const fm = { x: -9000, y: -9000 };

  const cleanup = () => {
    if (raf !== null) {
      cancelAnimationFrame(raf);
      raf = null;
    }
  };

  const fmt = (n: number) =>
    String(Math.max(0, Math.round(n))).padStart(4, "0");

  const mount = async () => {
    for (let i = 0; i < 300; i++) {
      const cv = root.querySelector<HTMLCanvasElement>(
        '[data-ref="field2Canvas"]',
      );
      if (cv) break;
      await new Promise((r) => requestAnimationFrame(r));
    }

    const cv = root.querySelector<HTMLCanvasElement>(
      '[data-ref="field2Canvas"]',
    );
    if (!cv || dead) return;

    try {
      await document.fonts.load("250px Anton", "TABSIR");
      await document.fonts.ready;
    } catch (e) {}

    const W = 1920,
      H = 1080;
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d", { willReadFrequently: true });
    if (!octx) return;

    octx.fillStyle = "#fff";
    octx.font = "250px Anton, sans-serif";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText("TABSIR", W / 2, H * 0.22);

    const img = octx.getImageData(0, 0, W, H).data;
    const R = Math.random;
    const ps: Array<{
      hx: number;
      hy: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      ph: number;
      tier: number;
    }> = [];

    for (let y = 0; y < H; y += 6) {
      for (let x = 0; x < W; x += 6) {
        if (img[(y * W + x) * 4 + 3] > 128) {
          ps.push({
            hx: x,
            hy: y,
            x: R() * W,
            y: R() * H,
            vx: 0,
            vy: 0,
            ph: R() * 6.283,
            tier: R() < 0.62 ? 0 : R() < 0.78 ? 1 : 2,
          });
        }
      }
    }

    const dust: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      s: number;
      a: number;
      ph: number;
    }> = Array.from({ length: 240 }, () => ({
      x: R() * W,
      y: R() * H,
      vx: (R() - 0.5) * 0.18,
      vy: (R() - 0.5) * 0.14,
      s: R() < 0.8 ? 1.4 : 2.2,
      a: 0.05 + R() * 0.13,
      ph: R() * 6.283,
    }));

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const tick = (t: number) => {
      if (dead) return;

      const acc = accent;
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
      const m = fm;

      for (const p of ps) {
        let ax = (p.hx - p.x) * 0.06;
        let ay = (p.hy - p.y) * 0.06;
        const dx = p.x - m.x,
          dy = p.y - m.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 19600) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / 140) * 9;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
        p.vx = (p.vx + ax) * 0.82;
        p.vy = (p.vy + ay) * 0.82;
        p.x += p.vx;
        p.y += p.vy;
      }

      const cols = [acc, "#DFE6E4", acc];
      const alphas = [0.95, 0.8, 0.35];
      const sizes = [3, 2.4, 3.8];

      for (let tier = 0; tier < 3; tier++) {
        ctx.fillStyle = cols[tier];
        ctx.globalAlpha = alphas[tier];
        const s = sizes[tier];
        const h = s / 2;
        for (const p of ps) {
          if (p.tier !== tier) continue;
          ctx.fillRect(
            p.x + Math.sin(t * 0.0013 + p.ph) * 1.3 - h,
            p.y + Math.cos(t * 0.0011 + p.ph) * 1.3 - h,
            s,
            s,
          );
        }
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    loop = tick;
    if (!offscreen) raf = requestAnimationFrame(tick);
  };

  const move = (e: MouseEvent) => {
    const cv = root.querySelector<HTMLCanvasElement>(
      '[data-ref="field2Canvas"]',
    );
    if (!cv) return;

    const r = cv.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 1920;
    const y = ((e.clientY - r.top) / r.height) * 1080;

    fm.x = x;
    fm.y = y;

    const xline = root.querySelector<HTMLElement>('[data-ref="f2xLine"]');
    if (xline) {
      xline.style.transform = `translateX(${x}px)`;
      xline.style.opacity = "1";
    }

    const yline = root.querySelector<HTMLElement>('[data-ref="f2yLine"]');
    if (yline) {
      yline.style.transform = `translateY(${y}px)`;
      yline.style.opacity = "1";
    }

    const readout = root.querySelector<HTMLElement>('[data-ref="f2Readout"]');
    if (readout) {
      readout.style.transform = `translate(${Math.min(x + 16, 1740)}px, ${Math.min(y + 14, 1030)}px)`;
      readout.style.opacity = "1";
      readout.textContent = `X ${fmt(x)} · Y ${fmt(y)}`;
    }
  };

  const leave = () => {
    fm.x = -9000;
    fm.y = -9000;

    for (const ref of ["f2xLine", "f2yLine", "f2Readout"]) {
      const el = root.querySelector<HTMLElement>(`[data-ref="${ref}"]`);
      if (el) el.style.opacity = "0";
    }
  };

  root.addEventListener("mousemove", move);
  root.addEventListener("mouseleave", leave);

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
      root.removeEventListener("mousemove", move);
      root.removeEventListener("mouseleave", leave);
    },
  };
};
