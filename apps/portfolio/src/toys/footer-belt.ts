import type { ToyMount } from "./types";
import { readAccent } from "./accent";

export const products = [
  {
    id: 1,
    name: "Open Notion",
    label: "OPEN NOTION",
    tag: "BETA",
    kind: "wire" as const,
    url: "#",
    bw: 196,
    bh: 106,
    desc: "Notion-style block editor for React. One JSON model, five output formats.",
  },
  {
    id: 2,
    name: "premium-ds",
    label: "PREMIUM-DS",
    tag: "LIVE" as const,
    kind: "solid" as const,
    url: "#",
    bw: 188,
    bh: 96,
    desc: "The React component library behind my CMS — fields, tables, overlays, toasts.",
  },
  {
    id: 3,
    name: "Analytics SDK",
    label: "ANALYTICS SDK",
    tag: "LIVE" as const,
    kind: "solid" as const,
    url: "#",
    bw: 212,
    bh: 100,
    desc: "Cookieless browser tracker plus crawler middleware. One script, no consent banner.",
  },
  {
    id: 4,
    name: "Analytics MCP",
    label: "ANALYTICS MCP",
    tag: "LIVE" as const,
    kind: "solid" as const,
    url: "#",
    bw: 212,
    bh: 92,
    desc: "MCP server that lets an agent instrument a site and query its own traffic.",
  },
  {
    id: 5,
    name: "fb-sdk",
    label: "FB-SDK",
    tag: "LIVE" as const,
    kind: "solid" as const,
    url: "#",
    bw: 140,
    bh: 108,
    desc: "Typed Facebook Graph API client. Ask for fields, await exactly that shape.",
  },
];

type Props = {
  showKeywords?: boolean;
  onStateChange?: (state: { mode: number; pinned: boolean }) => void;
};

type Crate = {
  id: number;
  name: string;
  label: string;
  tag: string;
  kind: "wire" | "solid";
  url: string;
  bw: number;
  bh: number;
  desc: string;
  x: number;
  y: number;
  w: number;
  h: number;
  px: number;
  vx: number;
  vy: number;
  angle: number;
  va: number;
  riding: boolean;
  insp: boolean;
  grab: boolean;
};

type Scan = {
  c: Crate;
  t: number;
};

type Sample = {
  x: number;
  y: number;
  t: number;
};

type Point = {
  x: number;
  y: number;
  dx?: number;
  dy?: number;
};

type DownInfo = {
  x: number;
  y: number;
  t: number;
  crate: Crate | null;
};

type Lever = {
  px: number;
  py: number;
  len: number;
};

export const mountFooterBelt: ToyMount<Props> = (root, props) => {
  let canvas: HTMLCanvasElement | null = null;
  let ctx: CanvasRenderingContext2D | null = null;
  let raf = 0;
  let offscreen = false;
  let last = 0;
  let beltPos = 0;
  let scan: Scan | null = null;
  let hintA = 1;
  let hintGone = false;
  let levDrag = false;
  let grabbed: Crate | null = null;
  let samples: Sample[] = [];
  let downInfo: DownInfo | null = null;
  let mx = 0;
  let my = 0;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let scale = 1;
  let DX = 0;
  let DY = 0;
  let bt = 0;
  let archX = 0;
  let placed = false;
  let crates: Crate[] = [];
  let lever: Lever = { px: 0, py: 0, len: 0 };
  let leverT = 0;
  let gOff: Point = { x: 0, y: 0, dx: 0, dy: 0 };
  let revT: ReturnType<typeof setTimeout> | null = null;
  let ro: ResizeObserver | null = null;
  let state = { mode: 0, pinned: false };
  let _down: ((e: PointerEvent) => void) | null = null;
  let _move: ((e: PointerEvent) => void) | null = null;
  let _up: ((e: PointerEvent) => void) | null = null;
  let accent = "";

  const reduced =
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  leverT = reduced ? 0 : 0.34;

  const setState = (newState: Partial<typeof state>) => {
    state = { ...state, ...newState };
    props.onStateChange?.(state);
  };

  const getP = (e: PointerEvent): Point => {
    const r = canvas!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * W,
      y: ((e.clientY - r.top) / r.height) * H,
    };
  };

  const knobPos = (): Point => {
    const th = ((-20 - 78 * leverT) * Math.PI) / 180;
    return {
      x: lever.px + Math.cos(th) * lever.len,
      y: lever.py + Math.sin(th) * lever.len,
    };
  };

  const hitCrate = (p: Point): Crate | null => {
    for (let i = crates.length - 1; i >= 0; i--) {
      const c = crates[i];
      if (
        p.x >= c.x - 6 &&
        p.x <= c.x + c.w + DX &&
        p.y >= c.y - c.h + DY - 6 &&
        p.y <= c.y + 6
      )
        return c;
    }
    return null;
  };

  const down = (e: PointerEvent) => {
    if (!canvas) return;
    e.preventDefault();
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {}
    const p = getP(e);
    const k = knobPos();
    if (Math.hypot(p.x - k.x, p.y - k.y) < 30) {
      levDrag = true;
      hintGone = true;
      return;
    }
    const c = hitCrate(p);
    downInfo = { x: p.x, y: p.y, t: performance.now(), crate: c };
    if (c) {
      grabbed = c;
      c.grab = true;
      c.riding = false;
      c.vx = 0;
      c.vy = 0;
      c.va = 0;
      gOff = { x: 0, y: 0, dx: p.x - c.x, dy: p.y - c.y };
      samples = [{ x: p.x, y: p.y, t: performance.now() }];
      hintGone = true;
    }
  };

  const move = (e: PointerEvent) => {
    if (!canvas) return;
    const p = getP(e);
    mx = p.x / W - 0.5;
    my = p.y / H - 0.5;
    if (levDrag) {
      const th = (Math.atan2(p.y - lever.py, p.x - lever.px) * 180) / Math.PI;
      leverT = Math.max(0, Math.min(1, (-20 - th) / 78));
      return;
    }
    if (grabbed) {
      const dx = gOff.dx ?? 0;
      const dy = gOff.dy ?? 0;
      grabbed.x = p.x - dx;
      grabbed.y = p.y - dy;
      samples.push({ x: p.x, y: p.y, t: performance.now() });
      if (samples.length > 6) samples.shift();
      return;
    }
    const k = knobPos();
    const overLever = Math.hypot(p.x - k.x, p.y - k.y) < 30;
    canvas.style.cursor = overLever ? "grab" : hitCrate(p) ? "grab" : "default";
  };

  const up = (e: PointerEvent) => {
    if (levDrag) {
      levDrag = false;
      return;
    }
    const g = grabbed;
    if (g) {
      grabbed = null;
      g.grab = false;
      const s = samples;
      const n = s.length;
      let vx = 0;
      let vy = 0;
      if (n >= 2) {
        const dt = (s[n - 1].t - s[0].t) / 1000;
        if (dt > 0.012) {
          vx = (s[n - 1].x - s[0].x) / dt;
          vy = (s[n - 1].y - s[0].y) / dt;
        }
      }
      const m = Math.hypot(vx, vy);
      const cap = 2300;
      if (m > cap) {
        vx *= cap / m;
        vy *= cap / m;
      }
      g.vx = vx;
      g.vy = vy;
      g.va = vx * 0.0015 + (Math.random() - 0.5) * 1.2;
      const d = downInfo;
      if (d && d.crate === g) {
        const p = getP(e);
        if (
          Math.hypot(p.x - d.x, p.y - d.y) < 7 &&
          performance.now() - d.t < 300
        ) {
          g.vx = 0;
          g.vy = 0;
          g.va = 0;
          if (state.pinned && state.mode === g.id) {
            setState({ mode: 0, pinned: false });
          } else {
            setState({ mode: g.id, pinned: true });
            if (revT) {
              clearTimeout(revT);
              revT = null;
            }
          }
        }
      }
    } else if (downInfo && !downInfo.crate) {
      const p = getP(e);
      if (
        Math.hypot(p.x - downInfo.x, p.y - downInfo.y) < 7 &&
        performance.now() - downInfo.t < 300 &&
        state.mode !== 0
      ) {
        setState({ mode: 0, pinned: false });
      }
    }
    downInfo = null;
  };

  const fit = () => {
    if (!canvas) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    dpr = window.devicePixelRatio || 1;
    const oldW = W || w;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    W = w;
    H = h;
    scale = Math.min(1, Math.max(0.58, w / 1500));
    DX = 42 * scale;
    DY = -28 * scale;
    bt = h - 88;
    archX = Math.max(200, w * 0.3);
    lever = {
      px: w - 118,
      py: bt - 20,
      len: 74 * Math.max(0.8, scale),
    };
    for (const c of crates) {
      c.w = c.bw * scale;
      c.h = c.bh * scale;
      if (placed) c.x *= w / oldW;
      if (c.riding) c.y = bt;
    }
    if (!placed) {
      const fr = [0.05, 0.24, 0.46, 0.68, 0.88];
      crates.forEach((c, i) => {
        c.x = w * fr[i];
        c.y = bt;
      });
      placed = true;
    }
  };

  const drawCrate = (k: Crate, ac: string) => {
    if (!ctx) return;
    const fg = "rgba(230,236,234,";
    const near = Math.max(0, 1 - Math.abs(bt - k.y) / 170);
    if (near > 0.05) {
      ctx.fillStyle = "rgba(0,0,0," + (0.42 * near).toFixed(3) + ")";
      ctx.beginPath();
      ctx.ellipse(k.x + k.w / 2 + DX * 0.4, bt + 8, k.w * 0.5, 6, 0, 0, 7);
      ctx.fill();
    }
    ctx.save();
    const cx = k.x + k.w / 2;
    const cy = k.y - k.h / 2;
    ctx.translate(cx, cy);
    ctx.rotate(k.angle);
    const w = k.w;
    const h = k.h;
    const F = [-w / 2, -h / 2, w, h];
    if (k.kind === "solid") {
      ctx.fillStyle = "#F2F6F4";
      ctx.beginPath();
      ctx.moveTo(-w / 2, -h / 2);
      ctx.lineTo(w / 2, -h / 2);
      ctx.lineTo(w / 2 + DX, -h / 2 + DY);
      ctx.lineTo(-w / 2 + DX, -h / 2 + DY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#AEB7B3";
      ctx.beginPath();
      ctx.moveTo(w / 2, -h / 2);
      ctx.lineTo(w / 2 + DX, -h / 2 + DY);
      ctx.lineTo(w / 2 + DX, h / 2 + DY);
      ctx.lineTo(w / 2, h / 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#DFE6E3";
      ctx.fillRect(F[0], F[1], F[2], F[3]);
      ctx.strokeStyle = "rgba(10,12,15,.25)";
      ctx.lineWidth = 1;
      ctx.strokeRect(F[0], F[1], F[2], F[3]);
    } else {
      ctx.strokeStyle = fg + ".2)";
      ctx.lineWidth = 1;
      ctx.strokeRect(F[0] + DX, F[1] + DY, w, h);
      ctx.beginPath();
      ctx.moveTo(-w / 2, h / 2);
      ctx.lineTo(-w / 2 + DX, h / 2 + DY);
      ctx.stroke();
      ctx.fillStyle = fg + ".035)";
      ctx.fillRect(F[0], F[1], F[2], F[3]);
      ctx.strokeStyle = fg + ".78)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(F[0], F[1], F[2], F[3]);
      ctx.beginPath();
      ctx.moveTo(-w / 2, -h / 2);
      ctx.lineTo(-w / 2 + DX, -h / 2 + DY);
      ctx.lineTo(w / 2 + DX, -h / 2 + DY);
      ctx.lineTo(w / 2, -h / 2);
      ctx.moveTo(w / 2 + DX, -h / 2 + DY);
      ctx.lineTo(w / 2 + DX, h / 2 + DY);
      ctx.lineTo(w / 2, h / 2);
      ctx.stroke();
    }
    const dark = k.kind === "solid";
    ctx.textAlign = "center";
    const fs = Math.min(24 * scale + 5, ((w - 26) / k.label.length) * 2.1);
    ctx.font = fs + "px Anton, sans-serif";
    ctx.fillStyle = dark ? "#0A0C0F" : fg + ".88)";
    ctx.fillText(k.label, 0, fs * 0.36);
    ctx.font = '8.5px "JetBrains Mono", monospace';
    ctx.fillStyle = dark ? "rgba(10,12,15,.55)" : fg + ".4)";
    ctx.fillText(k.tag, 0, h / 2 - 10);
    if (k.insp) {
      const qx = w / 2 - 15;
      const qy = -h / 2 + 14;
      ctx.strokeStyle = dark ? "rgba(10,12,15,.7)" : ac;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(qx, qy, 4.5, 0, 7);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(qx - 2, qy);
      ctx.lineTo(qx - 0.5, qy + 1.8);
      ctx.lineTo(qx + 2.2, qy - 2);
      ctx.stroke();
    }
    if (state.pinned && state.mode === k.id) {
      ctx.strokeStyle = ac;
      ctx.lineWidth = 2;
      const o = 9;
      const Ln = 11;
      const x0 = -w / 2 - o;
      const x1 = w / 2 + o;
      const y0 = -h / 2 - o;
      const y1 = h / 2 + o;
      ctx.beginPath();
      ctx.moveTo(x0, y0 + Ln);
      ctx.lineTo(x0, y0);
      ctx.lineTo(x0 + Ln, y0);
      ctx.moveTo(x1 - Ln, y0);
      ctx.lineTo(x1, y0);
      ctx.lineTo(x1, y0 + Ln);
      ctx.moveTo(x1, y1 - Ln);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x1 - Ln, y1);
      ctx.moveTo(x0 + Ln, y1);
      ctx.lineTo(x0, y1);
      ctx.lineTo(x0, y1 - Ln);
      ctx.stroke();
    }
    ctx.restore();
  };

  const draw = () => {
    if (!ctx) return;
    const ac = accent;
    const fg = "rgba(230,236,234,";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (!reduced) ctx.translate(mx * -7, my * -4);

    ctx.fillStyle = "#0B0D10";
    ctx.beginPath();
    ctx.moveTo(-60, bt);
    ctx.lineTo(W + 60, bt);
    ctx.lineTo(W + 60 + DX, bt + DY);
    ctx.lineTo(-60 + DX, bt + DY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = fg + ".14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-60 + DX, bt + DY);
    ctx.lineTo(W + 60 + DX, bt + DY);
    ctx.stroke();
    const off = ((beltPos % 130) + 130) % 130;
    ctx.strokeStyle = fg + ".07)";
    ctx.beginPath();
    for (let x = -off; x < W + 80; x += 130) {
      ctx.moveTo(x, bt);
      ctx.lineTo(x + DX, bt + DY);
    }
    ctx.stroke();
    ctx.strokeStyle = fg + ".34)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-60, bt);
    ctx.lineTo(W + 60, bt);
    ctx.stroke();

    ctx.fillStyle = "#090B0D";
    ctx.fillRect(-60, bt, W + 120, 26);
    ctx.strokeStyle = fg + ".08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -off; x < W + 80; x += 130) {
      ctx.moveTo(x + 3, bt + 4);
      ctx.lineTo(x - 5, bt + 22);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-60, bt + 26);
    ctx.lineTo(W + 60, bt + 26);
    ctx.strokeStyle = fg + ".12)";
    ctx.stroke();

    const ry = bt + 42;
    const spin = beltPos / 9;
    ctx.strokeStyle = fg + ".18)";
    ctx.lineWidth = 1.5;
    for (let x = 36; x < W - 12; x += 132) {
      ctx.beginPath();
      ctx.arc(x, ry, 9, 0, 7);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(spin) * 5.5, ry - Math.sin(spin) * 5.5);
      ctx.lineTo(x + Math.cos(spin) * 5.5, ry + Math.sin(spin) * 5.5);
      ctx.stroke();
    }
    ctx.strokeStyle = fg + ".08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, bt + 62);
    ctx.lineTo(W, bt + 62);
    ctx.stroke();

    const aX = archX;
    const s = scale;
    const beamY = bt - 236 * s;
    const pw = 15;
    const bx = aX + DX * 1.1;
    const by0 = beamY + DY * 1.1;
    const by1 = bt + DY * 1.1;
    ctx.fillStyle = "#0A0C0F";
    ctx.strokeStyle = fg + ".2)";
    ctx.lineWidth = 1.5;
    ctx.fillRect(bx - pw / 2, by0, pw, by1 - by0);
    ctx.strokeRect(bx - pw / 2, by0, pw, by1 - by0);

    ctx.fillStyle = "#0C0E11";
    ctx.strokeStyle = fg + ".3)";
    ctx.beginPath();
    ctx.moveTo(aX - pw / 2 - 6, beamY);
    ctx.lineTo(aX + pw / 2 + 6, beamY);
    ctx.lineTo(bx + pw / 2 + 6, by0);
    ctx.lineTo(bx - pw / 2 - 6, by0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(aX - pw / 2 - 6, beamY);
    ctx.lineTo(aX - pw / 2 - 6, beamY - 12);
    ctx.lineTo(aX + pw / 2 + 6, beamY - 12);
    ctx.lineTo(aX + pw / 2 + 6, beamY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = scan ? ac : fg + ".2)";
    ctx.beginPath();
    ctx.arc(aX, beamY - 6, 3, 0, 7);
    ctx.fill();

    if (scan) {
      const pr = Math.min(1, scan.t / 0.42);
      const a = Math.sin(Math.PI * pr);
      ctx.globalAlpha = a * 0.25;
      ctx.fillStyle = ac;
      ctx.beginPath();
      ctx.moveTo(aX, beamY);
      ctx.lineTo(aX + DX, beamY + DY);
      ctx.lineTo(aX + DX, bt + DY);
      ctx.lineTo(aX, bt);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = a * 0.9;
      ctx.strokeStyle = ac;
      ctx.lineWidth = 1.5;
      const sx = aX + DX * pr;
      ctx.beginPath();
      ctx.moveTo(sx, beamY + DY * pr);
      ctx.lineTo(sx, bt + DY * pr);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const order = crates
      .slice()
      .sort((a, b) => (a.grab ? 1 : 0) - (b.grab ? 1 : 0));
    for (const k of order) drawCrate(k, ac);

    ctx.fillStyle = "#0B0D10";
    ctx.strokeStyle = fg + ".4)";
    ctx.lineWidth = 1.5;
    ctx.fillRect(aX - pw / 2, beamY, pw, bt - beamY + 14);
    ctx.strokeRect(aX - pw / 2, beamY, pw, bt - beamY + 14);

    const k2 = knobPos();
    ctx.strokeStyle = fg + ".14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(
      lever.px,
      lever.py,
      lever.len + 12,
      ((-20 - 78) * Math.PI) / 180,
      (-20 * Math.PI) / 180,
    );
    ctx.stroke();
    ctx.fillStyle = "#0B0D10";
    ctx.strokeStyle = fg + ".35)";
    ctx.lineWidth = 1.5;
    ctx.fillRect(lever.px - 17, lever.py - 4, 34, 24);
    ctx.strokeRect(lever.px - 17, lever.py - 4, 34, 24);
    ctx.beginPath();
    ctx.moveTo(lever.px - 17 + DX * 0.3, lever.py - 4 + DY * 0.3);
    ctx.lineTo(lever.px + 17 + DX * 0.3, lever.py - 4 + DY * 0.3);
    ctx.lineTo(lever.px + 17, lever.py - 4);
    ctx.lineTo(lever.px - 17, lever.py - 4);
    ctx.closePath();
    ctx.fillStyle = "#0E1013";
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = levDrag ? ac : fg + ".72)";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lever.px, lever.py);
    ctx.lineTo(k2.x, k2.y);
    ctx.stroke();
    const gr = ctx.createRadialGradient(
      k2.x - 2.5,
      k2.y - 3,
      1,
      k2.x,
      k2.y,
      9.5,
    );
    gr.addColorStop(0, levDrag ? ac : "#E6ECEA");
    gr.addColorStop(1, levDrag ? "#0E3A22" : "#565E5B");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(k2.x, k2.y, 9, 0, 7);
    ctx.fill();
    ctx.lineCap = "butt";

    if (hintA > 0.01) {
      ctx.font = '10.5px "JetBrains Mono", monospace';
      ctx.textAlign = "left";
      ctx.fillStyle = fg + (0.3 * hintA).toFixed(3) + ")";
      ctx.fillText(
        "(  grab a crate  ·  pull the lever  )",
        Math.max(20, W * 0.06),
        bt - 190 * s - 40,
      );
    }
    ctx.restore();

    let g = ctx.createLinearGradient(0, 0, 70, 0);
    g.addColorStop(0, "#07080A");
    g.addColorStop(1, "rgba(7,8,10,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 70, H);
    g = ctx.createLinearGradient(W - 70, 0, W, 0);
    g.addColorStop(0, "rgba(7,8,10,0)");
    g.addColorStop(1, "#07080A");
    ctx.fillStyle = g;
    ctx.fillRect(W - 70, 0, 70, H);
  };

  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.033, (t - last) / 1000 || 0.016);
    last = t;
    if (!W) return;
    const speed = leverT * 225;
    beltPos += speed * dt;
    if (!hintGone && leverT > 0.55) hintGone = true;
    if (hintGone && hintA > 0) hintA = Math.max(0, hintA - dt * 2);
    const planeX = archX + DX * 0.5;
    for (const c of crates) {
      c.px = c.x;
      if (c.grab) continue;
      if (c.riding) {
        c.x += speed * dt;
        c.y = bt;
        c.angle *= Math.max(0, 1 - 10 * dt);
        const pcx = c.px + c.w / 2;
        const cx = c.x + c.w / 2;
        if (
          speed > 0 &&
          pcx < planeX &&
          cx >= planeX &&
          (!scan || scan.c !== c)
        ) {
          scan = { c, t: 0 };
        }
      } else {
        c.vy += 2300 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.angle += c.va * dt;
        if (c.angle > Math.PI) c.angle -= Math.PI * 2;
        if (c.angle < -Math.PI) c.angle += Math.PI * 2;
        if (c.y >= bt) {
          c.y = bt;
          if (Math.abs(c.vy) > 90) {
            c.vy = -c.vy * 0.24;
            c.vx *= 0.8;
            c.va = -c.va * 0.5 + c.vx * 0.0014;
          } else {
            c.vy = 0;
            c.vx = 0;
            c.va = 0;
            c.riding = true;
          }
        }
      }
      if (c.x > W + 260) c.x = -c.w - 260;
      if (c.x < -c.w - 320) c.x = W + 240;
    }
    for (let i = 0; i < crates.length; i++)
      for (let j = i + 1; j < crates.length; j++) {
        const a = crates[i];
        const b = crates[j];
        if (!a.riding || !b.riding || a.grab || b.grab) continue;
        const ov = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
        if (ov > 0) {
          const sh = ov / 2 + 1;
          if (a.x < b.x) {
            a.x -= sh;
            b.x += sh;
          } else {
            a.x += sh;
            b.x -= sh;
          }
        }
      }
    if (scan) {
      scan.t += dt;
      if (scan.t >= 0.42) {
        const c = scan.c;
        c.insp = true;
        scan = null;
        if (!state.pinned) {
          setState({ mode: c.id });
          if (revT) clearTimeout(revT);
          revT = setTimeout(() => {
            if (!state.pinned) setState({ mode: 0 });
          }, 5200);
        }
      }
    }
    draw();
  };

  const teardown = () => {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (ro) {
      ro.disconnect();
      ro = null;
    }
    if (canvas && _down) {
      canvas.removeEventListener("pointerdown", _down);
      canvas.removeEventListener("pointermove", _move!);
      canvas.removeEventListener("pointerup", _up!);
      canvas.removeEventListener("pointercancel", _up!);
    }
    if (revT) {
      clearTimeout(revT);
      revT = null;
    }
    canvas = null;
    ctx = null;
  };

  const mount = () => {
    accent = readAccent(root);
    canvas = root.querySelector<HTMLCanvasElement>("canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    if (!ctx) return;
    crates = products.map((p) => ({
      ...p,
      x: 0,
      y: 0,
      w: p.bw,
      h: p.bh,
      px: 0,
      vx: 0,
      vy: 0,
      angle: 0,
      va: 0,
      riding: true,
      insp: false,
      grab: false,
    }));
    placed = false;
    _down = (e) => down(e);
    _move = (e) => move(e);
    _up = (e) => up(e);
    canvas.addEventListener("pointerdown", _down);
    canvas.addEventListener("pointermove", _move);
    canvas.addEventListener("pointerup", _up);
    canvas.addEventListener("pointercancel", _up);
    ro = new ResizeObserver(() => fit());
    ro.observe(canvas);
    fit();
    const start = () => {
      if (!raf && canvas && !offscreen) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.load("30px Anton");
      document.fonts.load('10px "JetBrains Mono"');
      document.fonts.ready.then(start);
      setTimeout(start, 900);
    } else {
      start();
    }
  };

  mount();

  return {
    pause() {
      offscreen = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    resume() {
      offscreen = false;
      if (!raf && canvas) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    },
    destroy() {
      teardown();
    },
  };
};
