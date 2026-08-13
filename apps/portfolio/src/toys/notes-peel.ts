import type { ToyMount } from "./types";

type Props = {
  dogEar: "small" | "medium" | "large";
  showIndex?: boolean;
};

export const postsData = [
  {
    id: "postchart",
    title: "Ten months on PostChart",
    date: "MAY 7, 2026",
    readTime: "8 MIN",
    category: "CASE-STUDY",
    dek: "What ten months of real users did to the schema, the billing code, and my assumptions.",
  },
  {
    id: "opennotion",
    title: "Two perf bugs in Open Notion",
    date: "APR 3, 2026",
    readTime: "9 MIN",
    category: "CASE-STUDY",
    dek: "One was a render loop. The other was work the user never asked for.",
  },
  {
    id: "cms",
    title: "Why I built my own CMS (and yes, Sanity would have worked)",
    date: "MAR 13, 2026",
    readTime: "5 MIN",
    category: "CASE-STUDY",
    dek: "The tradeoff, the week it cost, and what I would keep if I did it again.",
  },
];

export const mountNotesPeel: ToyMount<Props> = (root, props) => {
  const W = 1000;
  const H = 730;
  const PAD = 760;

  let order = [0, 1, 2];
  let fold = { x: 954, y: 26 };
  let target = { x: 954, y: 26 };
  let vel = { x: 0, y: 0 };
  let p = 0;
  let dragging = false;
  let busy = false;
  let frozen = false;
  let queue = 0;
  let rafId = 0;
  let timerId: NodeJS.Timeout | null = null;
  let parts: Array<{
    root: HTMLElement;
    sheet: HTMLElement;
    flap: HTMLElement;
    under: HTMLElement;
    dim: HTMLElement;
    hot: HTMLElement;
    onDown?: (e: PointerEvent) => void;
    onEnter?: () => void;
    onLeave?: () => void;
  }> = [];
  let cells: Array<
    HTMLElement & {
      onClick?: () => void;
      onEnter?: () => void;
      onLeave?: () => void;
    }
  > = [];
  let hovering = false;
  let moved = false;
  let start = { x: 0, y: 0 };
  let off = { x: 0, y: 0 };
  let tries = 0;
  let capturePointerId: number | null = null;

  function ear(): number {
    const sizes: Record<string, number> = {
      small: 34,
      medium: 52,
      large: 76,
    };
    return sizes[props.dogEar ?? "medium"] || 52;
  }

  function idleFold() {
    const t = ear();
    return { x: W - t * 0.88, y: t * 0.5 };
  }

  function hoverFold() {
    const t = ear() * 2.3;
    return { x: W - t * 0.88, y: t * 0.5 };
  }

  function raw(P: { x: number; y: number }) {
    const d = { x: P.x - W, y: P.y };
    const len = Math.hypot(d.x, d.y);
    if (len < 3) return null;
    const M = { x: (W + P.x) / 2, y: P.y / 2 };
    const rect = [
      { x: 0, y: 0 },
      { x: W, y: 0 },
      { x: W, y: H },
      { x: 0, y: H },
    ];

    const f = (pt: { x: number; y: number }) =>
      (pt.x - M.x) * d.x + (pt.y - M.y) * d.y;

    const cut = (
      poly: { x: number; y: number }[],
      neg: boolean,
    ): { x: number; y: number }[] => {
      const out: { x: number; y: number }[] = [];
      for (let i = 0; i < poly.length; i++) {
        const A = poly[i];
        const B = poly[(i + 1) % poly.length];
        const fa = f(A);
        const fb = f(B);
        const ia = neg ? fa <= 0 : fa >= 0;
        const ib = neg ? fb <= 0 : fb >= 0;
        if (ia) out.push(A);
        if (ia !== ib) {
          const t = fa / (fa - fb);
          out.push({
            x: A.x + (B.x - A.x) * t,
            y: A.y + (B.y - A.y) * t,
          });
        }
      }
      return out;
    };

    const hole = cut(rect, true);
    const rest = cut(rect, false);
    if (hole.length < 3) return null;

    const n = { x: d.x / len, y: d.y / len };
    const flap = hole.map((pt) => {
      const k = 2 * ((pt.x - M.x) * n.x + (pt.y - M.y) * n.y);
      return { x: pt.x - k * n.x, y: pt.y - k * n.y };
    });

    let a = 0;
    for (let i = 0; i < hole.length; i++) {
      const q = hole[i];
      const r = hole[(i + 1) % hole.length];
      a += q.x * r.y - r.x * q.y;
    }

    return { hole, rest, flap, M, n, len, area: Math.abs(a) / 2 };
  }

  function paint() {
    if (frozen || !parts) return;
    const f = parts[order[0]];
    const next = parts[order[1]];
    const g = raw({
      x: Math.min(fold.x, W - 4),
      y: Math.max(fold.y, 3),
    });

    if (!g) {
      p = 0;
      f.sheet.style.clipPath = "none";
      f.flap.style.opacity = "0";
      f.under.style.opacity = "0";
      if (next) next.dim.style.opacity = "1";
      return;
    }

    const D = PAD;
    const poly = (pts: { x: number; y: number }[], o: number) =>
      "polygon(" +
      pts
        .map((q) => (q.x + o).toFixed(2) + "px " + (q.y + o).toFixed(2) + "px")
        .join(",") +
      ")";

    f.sheet.style.clipPath =
      g.rest.length > 2 ? poly(g.rest, 0) : "polygon(0px 0px,0px 0px,0px 0px)";
    f.under.style.clipPath = poly(g.hole, 0);
    f.flap.style.clipPath = poly(g.flap, D);
    f.flap.style.opacity = "1";
    f.under.style.opacity = "1";

    p = Math.min(1, g.area / (W * H));

    const open = 40 * Math.sin(Math.PI * Math.pow(p, 0.62));
    const ux = -g.n.y;
    const uy = g.n.x;
    const ox = (g.M.x + D).toFixed(2);
    const oy = (g.M.y + D).toFixed(2);
    f.flap.style.transform =
      "translate3d(" +
      ox +
      "px," +
      oy +
      "px,0) rotate3d(" +
      ux.toFixed(4) +
      "," +
      uy.toFixed(4) +
      ",0," +
      (-open).toFixed(2) +
      "deg) translate3d(-" +
      ox +
      "px,-" +
      oy +
      "px,0)";

    const v = g.n;
    const proj = v.x * (g.M.x - W / 2) + v.y * (g.M.y - H / 2);
    const ang = (Math.atan2(v.x, -v.y) * 180) / Math.PI;
    const L = Math.abs((W + 2 * D) * v.x) + Math.abs((H + 2 * D) * v.y);
    const c = proj + L / 2;
    f.flap.style.background =
      "linear-gradient(" +
      ang.toFixed(2) +
      "deg, #090B0D 0px, #090B0D " +
      c.toFixed(1) +
      "px," +
      " var(--line-strong) " +
      (c + 0.9).toFixed(1) +
      "px," +
      " color-mix(in oklab, var(--accent) 26%, var(--body)) " +
      (c + 3.2).toFixed(1) +
      "px," +
      " var(--body) " +
      (c + 13).toFixed(1) +
      "px, #11161A " +
      (c + 44).toFixed(1) +
      "px," +
      " #0C0F13 " +
      (c + 120).toFixed(1) +
      "px, #090B0E " +
      (c + 320).toFixed(1) +
      "px)";

    const L2 = Math.abs(W * v.x) + Math.abs(H * v.y);
    const c2 = L2 - (proj + L2 / 2);
    f.under.style.background =
      "linear-gradient(" +
      (ang + 180).toFixed(2) +
      "deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) " +
      c2.toFixed(1) +
      "px," +
      " rgba(0,0,0,.84) " +
      (c2 + 1.4).toFixed(1) +
      "px, rgba(0,0,0,.44) " +
      (c2 + 44).toFixed(1) +
      "px," +
      " rgba(0,0,0,0) " +
      (c2 + 210).toFixed(1) +
      "px)";

    if (next)
      next.dim.style.opacity = String(Math.max(0, Math.min(1, 1 - p * 1.7)));
  }

  function layout(animate: number[] = [], skip?: number) {
    const set = new Set(animate || []);
    order.forEach((pi, slot) => {
      if (pi === skip) return;
      const part = parts[pi];
      part.root.style.transition = set.has(pi)
        ? "transform .62s cubic-bezier(.2,.85,.25,1)"
        : "none";
      part.root.style.opacity = "1";
      part.root.style.transform =
        "translate(" +
        slot * 13 +
        "px," +
        slot * -11 +
        "px) rotate(" +
        (slot * 1.15).toFixed(2) +
        "deg)";
      part.root.style.zIndex = String(20 - slot);
      part.hot.style.pointerEvents = slot === 0 ? "auto" : "none";
      if (slot > 0) {
        part.dim.style.opacity = "1";
        part.flap.style.opacity = "0";
        part.flap.style.transform = "none";
        part.under.style.opacity = "0";
        part.sheet.style.clipPath = "none";
      }
    });
  }

  function syncCells() {
    if (!cells) return;
    cells.forEach((c, i) => {
      const slot = order.indexOf(i);
      c.style.display = slot === 0 ? "none" : "block";
      c.style.order = String(slot);
      c.style.color = "rgba(230,236,234,.52)";
    });
  }

  function easeOutCubic(u: number) {
    return 1 - Math.pow(1 - u, 3);
  }

  function easeOutBack(u: number) {
    const p = u - 1;
    return 1 + 2.3 * p * p * p + 1.3 * p * p;
  }

  function slap(u: number) {
    if (u < 0.74) {
      const t = u / 0.74;
      return 1.07 * (1 - Math.pow(1 - t, 2.4));
    }
    const t = (u - 0.74) / 0.26;
    return 1.07 - 0.07 * (1 - Math.pow(1 - t, 2));
  }

  function tweenFold(
    to: { x: number; y: number },
    ms: number,
    ease: (u: number) => number,
    done?: () => void,
  ) {
    if (rafId) cancelAnimationFrame(rafId);
    const from = { x: fold.x, y: fold.y };
    const t0 = performance.now();
    const step = (now: number) => {
      const u = Math.min(1, (now - t0) / ms);
      const e = ease(u);
      fold = {
        x: from.x + (to.x - from.x) * e,
        y: from.y + (to.y - from.y) * e,
      };
      paint();
      if (u < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = 0;
        if (done) done();
      }
    };
    rafId = requestAnimationFrame(step);
  }

  function local(e: PointerEvent) {
    const r = parts[order[0]].root.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) * W) / r.width,
      y: ((e.clientY - r.top) * H) / r.height,
    };
  }

  function hover(i: number, on: boolean) {
    hovering = on && order[0] === i;
    if (busy || dragging || order[0] !== i) return;
    tweenFold(
      on ? hoverFold() : idleFold(),
      on ? 340 : 460,
      on ? easeOutCubic : easeOutBack,
    );
  }

  const tick = () => {
    const k = 0.28;
    const nx = fold.x + (target.x - fold.x) * k;
    const ny = fold.y + (target.y - fold.y) * k;
    vel = { x: nx - fold.x, y: ny - fold.y };
    fold = { x: nx, y: ny };
    paint();
    if (!dragging) return;
    if (p > 0.93) {
      release(true);
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  function down(e: PointerEvent, i: number) {
    if (busy || order[0] !== i) return;
    e.preventDefault();
    const pt = parts[i];
    try {
      pt.hot.setPointerCapture(e.pointerId);
      capturePointerId = e.pointerId;
    } catch {}
    pt.hot.style.cursor = "grabbing";
    dragging = true;
    moved = false;
    start = { x: e.clientX, y: e.clientY };
    vel = { x: 0, y: 0 };
    const g = local(e);
    off = { x: fold.x - g.x, y: fold.y - g.y };
    target = { x: fold.x, y: fold.y };
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  function move(e: PointerEvent) {
    if (!dragging) return;
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4) moved = true;
    const g = local(e);
    target = {
      x: Math.min(g.x + off.x, W - 4),
      y: Math.max(g.y + off.y, 3),
    };
  }

  function release(auto: boolean) {
    if (!dragging) return;
    dragging = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    const pt = parts[order[0]];
    if (capturePointerId !== null) {
      try {
        pt.hot.releasePointerCapture(capturePointerId);
      } catch {}
      capturePointerId = null;
    }
    pt.hot.style.cursor = "grab";
    if (!moved && !auto) {
      clickPeel();
      return;
    }
    const sp = Math.hypot(vel.x, vel.y);
    if (auto || p > 0.5 || sp > 24) {
      let d;
      if (sp > 1.5) {
        d = { x: vel.x / sp, y: vel.y / sp };
      } else {
        const dx = fold.x - W;
        const dy = fold.y || 1;
        const m = Math.hypot(dx, dy) || 1;
        d = { x: dx / m, y: dy / m };
      }
      flyOff(d, sp);
    } else {
      tweenFold(hovering ? hoverFold() : idleFold(), 300, slap);
    }
  }

  function clickPeel() {
    flyOff({ x: -0.72, y: 0.694 }, 16);
  }

  function flyOff(dir: { x: number; y: number }, speed: number) {
    if (busy || !parts) return;
    busy = true;
    hovering = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    let s = Math.max(speed, 16);
    let n = 0;
    const step = () => {
      s = Math.min(s * 1.07, 300);
      fold = {
        x: fold.x + dir.x * s,
        y: fold.y + dir.y * s,
      };
      paint();
      if (p >= 0.9 || ++n > 150) {
        detach();
        return;
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  }

  function detach() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    const gone = order[0];
    const pt = parts[gone];
    frozen = true;
    const nxt = parts[order[1]];
    if (nxt) nxt.dim.style.opacity = "0";
    pt.root.style.transition =
      "transform .82s cubic-bezier(.36,0,.74,.32), opacity .5s ease-in .24s";
    pt.root.style.transform = "translate(-380px,780px) rotate(-16deg)";
    pt.root.style.opacity = "0";
    order.push(order.shift()!);
    layout(
      order.filter((i) => i !== gone),
      gone,
    );
    syncCells();
    timerId = setTimeout(() => recycle(gone), 800);
  }

  function recycle(gone: number) {
    if (!parts) return;
    const pt = parts[gone];
    const slot = order.indexOf(gone);
    pt.root.style.transition = "none";
    pt.root.style.opacity = "0";
    pt.root.style.transform =
      "translate(" +
      slot * 13 +
      "px," +
      slot * -11 +
      "px) rotate(" +
      (slot * 1.15).toFixed(2) +
      "deg)";
    pt.root.style.zIndex = String(20 - slot);
    pt.hot.style.pointerEvents = "none";
    pt.sheet.style.clipPath = "none";
    pt.flap.style.opacity = "0";
    pt.flap.style.transform = "none";
    pt.under.style.opacity = "0";
    pt.dim.style.opacity = "1";
    layout([], gone);
    frozen = false;
    fold = idleFold();
    p = 0;
    paint();
    requestAnimationFrame(() => {
      pt.root.style.transition = "opacity .34s linear";
      pt.root.style.opacity = "1";
      busy = false;
      if (queue > 0) {
        queue--;
        setTimeout(() => clickPeel(), 100);
      }
    });
  }

  function jump(i: number) {
    if (!parts || busy) return;
    const at = order.indexOf(i);
    if (at <= 0) return;
    queue = at - 1;
    clickPeel();
  }

  function onMove(e: PointerEvent) {
    move(e);
  }

  function onUp() {
    release(false);
  }

  function boot() {
    const pages = Array.from(root.querySelectorAll<HTMLElement>("[data-page]"));
    if (pages.length < 3) {
      if (tries++ < 120) {
        rafId = requestAnimationFrame(() => {
          if (root) boot();
        });
      }
      return;
    }
    pages.sort(
      (a, b) =>
        parseInt(a.dataset.page || "0") - parseInt(b.dataset.page || "0"),
    );
    parts = pages.map((p) => ({
      root: p,
      sheet: p.querySelector("[data-sheet]")!,
      flap: p.querySelector("[data-flap]")!,
      under: p.querySelector("[data-under]")!,
      dim: p.querySelector("[data-dim]")!,
      hot: p.querySelector("[data-hot]")!,
    }));
    cells = Array.from(root.querySelectorAll("[data-cell]"));

    window.addEventListener("pointermove", onMove, {
      passive: true,
    });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    parts.forEach((pt, i) => {
      pt.onDown = (e: PointerEvent) => down(e, i);
      pt.onEnter = () => hover(i, true);
      pt.onLeave = () => hover(i, false);
      pt.hot.addEventListener("pointerdown", pt.onDown);
      pt.hot.addEventListener("pointerenter", pt.onEnter);
      pt.hot.addEventListener("pointerleave", pt.onLeave);
    });
    cells.forEach((c, i) => {
      c.onClick = () => jump(i);
      c.onEnter = () => {
        c.style.color = "#E6ECEA";
      };
      c.onLeave = () => {
        c.style.color = "rgba(230,236,234,.52)";
      };
      c.addEventListener("click", c.onClick);
      c.addEventListener("pointerenter", c.onEnter);
      c.addEventListener("pointerleave", c.onLeave);
    });

    fold = idleFold();
    layout([0, 1, 2]);
    paint();
    syncCells();
  }

  function teardown() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    if (timerId) clearTimeout(timerId);
    timerId = null;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    if (parts) {
      parts.forEach((pt) => {
        if (pt.onDown) pt.hot.removeEventListener("pointerdown", pt.onDown);
        if (pt.onEnter) pt.hot.removeEventListener("pointerenter", pt.onEnter);
        if (pt.onLeave) pt.hot.removeEventListener("pointerleave", pt.onLeave);
      });
    }
    if (cells) {
      cells.forEach((c) => {
        if (c.onClick) c.removeEventListener("click", c.onClick);
        if (c.onEnter) c.removeEventListener("pointerenter", c.onEnter);
        if (c.onLeave) c.removeEventListener("pointerleave", c.onLeave);
      });
    }
    parts = [];
    cells = [];
    dragging = false;
    busy = false;
    frozen = false;
    tries = 0;
    capturePointerId = null;
  }

  boot();

  return {
    destroy() {
      teardown();
    },
  };
};
