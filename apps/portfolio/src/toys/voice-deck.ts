import type { ToyMount } from "./types";
import { readAccent, readToken } from "./accent";

type Props = {
  previewCount: number;
  autoAdvance: boolean;
  oblique: number;
};

const LINE_SPOKEN_OPACITY = "1";
const LINE_UPCOMING_OPACITY = "0.45";
const LINE_UPCOMING_SHIFT = "translateX(10px)";

type Card = {
  el: HTMLElement;
  i: number;
  canvas: HTMLCanvasElement | null;
  video: HTMLVideoElement | null;
  face: HTMLElement | null;
  dim: HTMLElement | null;
  prog: HTMLElement | null;
  chrome: HTMLElement | null;
  sound: HTMLElement | null;
  tc: HTMLElement | null;
  sheen: HTMLElement | null;
  ar: number;
  duration: number;
  cur: {
    x: number;
    y: number;
    z: number;
    ry: number;
    rz: number;
    o: number;
    d: number;
  };
  vel: {
    x: number;
    y: number;
    z: number;
    ry: number;
    rz: number;
    o: number;
    d: number;
  };
  cw?: number;
  ch?: number;
  ctx?: CanvasRenderingContext2D;
  row?: HTMLElement;
};

export const mountVoiceDeck: ToyMount<Props> = (root, props) => {
  const accent = readAccent(root);
  const dimInk = readToken(root, "--ink-4", "rgba(230,236,234,.5)");
  let stage: HTMLElement | null = null;
  let grid: HTMLElement | null = null;
  let tstack: HTMLElement | null = null;
  let roster: HTMLElement | null = null;

  let W = 0;
  let H = 0;
  let narrow = false;

  let n = 0;
  let order: number[] = [];
  let flying: number | null = null;
  let flyT = 0;
  let t = 0;
  let paused = false;
  let sound = false;
  let px = 0;
  let py = 0;
  let tpx = 0;
  let tpy = 0;

  let cards: Card[] = [];
  let blocks: HTMLElement[] = [];

  let last = 0;
  let raf = 0;
  let ro: ResizeObserver | null = null;
  let measureQueued = false;
  let footageWired = false;

  const dims = (): [number, number] => {
    const w = W || stage?.offsetWidth || 1;
    const h = H || stage?.offsetHeight || 1;
    return [w, h];
  };

  const set = (el: HTMLElement | null, prop: string, val: string) => {
    if (el && el.style[prop as any] !== val) {
      el.style[prop as any] = val;
    }
  };

  const slotPose = (
    slot: number,
  ): {
    x: number;
    y: number;
    z: number;
    ry: number;
    rz: number;
    o: number;
    d: number;
  } => {
    const ob = props.oblique ?? 13;
    const [w, h] = dims();
    if (slot === 0) {
      return { x: 0, y: 0, z: w * 0.012, ry: -ob, rz: -1.2, o: 1, d: 0 };
    }
    const k = Math.min(slot, 3) + Math.max(0, slot - 3) * 0.34;
    return {
      x: k * w * 0.056,
      y: k * -h * 0.066,
      z: -k * w * 0.175,
      ry: -ob - k * 1.6,
      rz: -1.2 + k * 1.4,
      o: slot > 5 ? 0 : 1,
      d: Math.min(0.86, 0.56 + (slot - 1) * 0.09),
    };
  };

  const target = (
    c: Card,
  ): {
    x: number;
    y: number;
    z: number;
    ry: number;
    rz: number;
    o: number;
    d: number;
  } => {
    const [w, h] = dims();
    if (flying === c.i) {
      return {
        x: -w * 0.8,
        y: h * 0.3,
        z: w * 0.14,
        ry: -46,
        rz: -16,
        o: 0,
        d: 0.5,
      };
    }
    return slotPose(order.indexOf(c.i));
  };

  const wireFootage = () => {
    if (footageWired) return;
    footageWired = true;
    cards.forEach((c) => {
      const src = c.el.getAttribute("data-src");
      if (src && c.video) {
        c.video.src = src;
        c.video.style.display = "block";
        if (c.canvas) c.canvas.style.display = "none";
        c.video.muted = true;
        if (order[0] === c.i) c.video.play().catch(() => {});
        c.video.addEventListener("loadedmetadata", () => {
          c.duration = c.video?.duration || c.duration;
        });
      }
    });
  };

  const drawFootage = (c: Card, live: boolean) => {
    if (c.video && c.video.src) return;
    const w = c.el.offsetWidth;
    const h = c.el.offsetHeight;
    if (!w || !h) return;
    if (c.cw !== w || c.ch !== h) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (c.canvas) {
        c.canvas.width = Math.round(w * dpr);
        c.canvas.height = Math.round(h * dpr);
        const ctx = c.canvas.getContext("2d");
        if (ctx) {
          c.ctx = ctx;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
      }
      c.cw = w;
      c.ch = h;
    }
    const ctx = c.ctx;
    if (!ctx || !c.canvas) return;
    const time = live ? t : 0;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0A0C0F";
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();
    const key = ctx.createLinearGradient(0, 0, w * 0.8, h);
    key.addColorStop(0, "rgba(255,255,255,.05)");
    key.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = key;
    ctx.fillRect(0, 0, w, h);

    const step = Math.max(16, w * 0.031);
    const drift = (time * 11) % step;
    ctx.strokeStyle = "rgba(255,255,255,.05)";
    ctx.lineWidth = 1;
    for (let x = -h; x < w + h; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + drift, 0);
      ctx.lineTo(x + drift + h * 0.5, h);
      ctx.stroke();
    }
    const band = w * 0.27;
    const bx = ((time / c.duration) % 1) * (w + band * 2) - band;
    const g = ctx.createLinearGradient(bx - band, 0, bx + band, h);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(
      0.5,
      live ? "rgba(255,255,255,.055)" : "rgba(255,255,255,.02)",
    );
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const v = ctx.createRadialGradient(
      w / 2,
      h / 2,
      Math.min(w, h) * 0.2,
      w / 2,
      h / 2,
      Math.max(w, h) * 0.72,
    );
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,.55)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    const pad = Math.max(10, w * 0.022);
    ctx.strokeStyle = "rgba(255,255,255,.08)";
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    const cl = Math.max(8, w * 0.017);
    const cx = w / 2;
    const cy = h / 2;
    ctx.strokeStyle = "rgba(230,236,234,.18)";
    ctx.beginPath();
    ctx.moveTo(cx - cl, cy);
    ctx.lineTo(cx + cl, cy);
    ctx.moveTo(cx, cy - cl);
    ctx.lineTo(cx, cy + cl);
    ctx.stroke();
  };

  const formatTimecode = (s: number): string => {
    s = Math.max(0, s);
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  };

  const applySizes = () => {
    const boxW = W * (n > 1 ? 0.9 : 0.97);
    const boxH = H * (n > 1 ? 0.84 : 0.94);
    cards.forEach((c) => {
      const w = Math.min(boxW, boxH * c.ar);
      const h = w / c.ar;
      set(c.el, "width", Math.round(w) + "px");
      set(c.el, "height", Math.round(h) + "px");
    });
  };

  const remeasure = () => {
    if (!stage || !cards || !root) return;
    const cw = root.clientWidth;
    narrow = cw < 900;
    set(
      grid,
      "gridTemplateColumns",
      narrow
        ? "minmax(0px, 1fr)"
        : "minmax(0px, 1fr) clamp(280px, 28.1cqw, 540px)",
    );
    set(
      stage,
      "height",
      narrow
        ? Math.round(Math.min(cw * 0.62, 520)) + "px"
        : "clamp(220px, 33.3cqw, 640px)",
    );

    W = stage.offsetWidth || 1;
    H = stage.offsetHeight || 1;
    set(stage, "perspective", Math.round(Math.max(700, W * 1.85)) + "px");
    set(stage, "perspectiveOrigin", "50% 46%");
    applySizes();
  };

  const measure = () => {
    if (measureQueued) return;
    measureQueued = true;
    requestAnimationFrame(() => {
      measureQueued = false;
      remeasure();
    });
  };

  const paintSound = () => {
    cards.forEach((c) => {
      if (!c.sound) return;
      c.sound.style.color = sound ? accent : dimInk;
      const strike = c.sound.querySelector<HTMLElement>("[data-strike]");
      if (strike) strike.style.opacity = sound ? "0" : ".85";
      if (!sound) {
        Array.from(c.sound.querySelectorAll("[data-bar]")).forEach((b) => {
          (b as SVGElement).setAttribute("height", "3");
          (b as SVGElement).setAttribute("y", "6");
        });
      }
    });
  };

  const paintMeter = (c: Card) => {
    if (!sound || !c.sound) return;
    Array.from(c.sound.querySelectorAll("[data-bar]")).forEach((b, k) => {
      const h = 3 + 5.5 * (1 + Math.sin(t * 7 + k * 1.7)) * (paused ? 0 : 1);
      (b as SVGElement).setAttribute("height", h.toFixed(2));
      (b as SVGElement).setAttribute("y", (7.5 - h / 2).toFixed(2));
    });
  };

  const togglePause = () => {
    paused = !paused;
    const c = cards[order[0]];
    if (c && c.video && c.video.src) {
      if (paused) {
        c.video.pause();
      } else {
        c.video.play().catch(() => {});
      }
    }
  };

  const buildRoster = () => {
    if (!roster) return;
    roster.innerHTML = "";
    if (n < 2) {
      roster.style.display = "none";
      return;
    }
    roster.style.display = "block";
    const r = roster;
    cards.forEach((c) => {
      const row = document.createElement("div");
      row.style.cssText =
        "display:flex;align-items:baseline;gap:clamp(10px,.94cqw,18px);padding:clamp(10px,.73cqw,14px) 2px;border-bottom:1px solid rgba(255,255,255,.07);cursor:pointer;font-family:'JetBrains Mono',monospace;font-size:clamp(9px,.6cqw,11.5px);letter-spacing:.16em;transition:color .2s ease;";
      row.innerHTML =
        '<span style="opacity:.34">' +
        String(c.i + 1).padStart(2, "0") +
        "</span>" +
        '<span style="flex:1;text-transform:uppercase">' +
        (c.el.getAttribute("data-name") || "") +
        '</span><span data-rs style="opacity:.34">&mdash;</span>';
      row.onclick = () => bringForward(c.i);
      r.appendChild(row);
      c.row = row;
    });
  };

  const onFront = () => {
    t = 0;
    paused = false;
    if (cards) applySizes();
    const f = order[0];
    blocks.forEach((b, i) => {
      const on = i === f;
      b.style.position = on ? "relative" : "absolute";
      b.style.inset = on ? "auto" : "0";
      b.style.opacity = on ? "1" : "0";
      b.style.pointerEvents = on ? "auto" : "none";
      if (!on) {
        Array.from(b.querySelectorAll<HTMLElement>("[data-at]")).forEach(
          (p) => {
            p.style.opacity = LINE_UPCOMING_OPACITY;
            p.style.transform = LINE_UPCOMING_SHIFT;
          },
        );
      }
    });
    cards.forEach((c) => {
      if (c.prog) c.prog.style.width = "0%";
      if (c.video && c.video.src) {
        c.video.muted = !(sound && c.i === f);
        if (c.i === f) {
          c.video.currentTime = 0;
          c.video.play().catch(() => {});
        } else {
          c.video.pause();
        }
      }
      if (c.row) {
        const rs = c.row.querySelector("[data-rs]");
        if (rs) rs.innerHTML = c.i === f ? "PLAYING" : "&mdash;";
        c.row.style.color = c.i === f ? "#E6ECEA" : "rgba(230,236,234,.5)";
      }
    });
  };

  const fling = () => {
    const gone = order.shift();
    if (gone !== undefined) order.push(gone);
    flying = gone ?? null;
    flyT = 0;
    onFront();
  };

  const bringForward = (i: number) => {
    if (order[0] === i) return;
    order = order.filter((k) => k !== i);
    order.unshift(i);
    onFront();
  };

  const advance = () => {
    if (n > 1) fling();
    else t = 0;
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const front = cards[order[0]];

    if (!paused) {
      if (front && front.video && front.video.src) {
        t = front.video.currentTime;
      } else {
        t += dt;
      }
    }
    if (front && t >= front.duration) {
      if ((props.autoAdvance ?? true) && n > 1) {
        fling();
      } else {
        t = 0;
      }
    }

    if (flying !== null) {
      flyT += dt;
      if (flyT > 0.42) {
        const c = cards[flying];
        flying = null;
        Object.assign(c.cur, slotPose(order.indexOf(c.i)), { o: 0 });
        c.vel = { x: 0, y: 0, z: 0, ry: 0, rz: 0, o: 0, d: 0 };
      }
    }

    px += (tpx - px) * 0.06;
    py += (tpy - py) * 0.06;

    const k = flying !== null ? 0.16 : 0.085;
    const damp = 0.8;
    cards.forEach((c) => {
      const tg = target(c);
      for (const key of ["x", "y", "z", "ry", "rz", "o", "d"] as const) {
        if (!Number.isFinite(c.cur[key]) || !Number.isFinite(c.vel[key])) {
          c.cur[key] = Number.isFinite(tg[key]) ? tg[key] : 0;
          c.vel[key] = 0;
          continue;
        }
        c.vel[key] = (c.vel[key] + (tg[key] - c.cur[key]) * k) * damp;
        c.cur[key] += c.vel[key];
      }
      const p = c.cur;
      const slot = order.indexOf(c.i);
      const isFront = slot === 0 && flying !== c.i;
      const [w] = dims();
      const drift =
        w * (slot === 0 ? 0.029 : Math.max(0.006, 0.029 - slot * 0.009));
      const tY = (slot === 0 ? 4.4 : 1.1) * px;
      const tX = (slot === 0 ? 3 : 0.8) * -py;
      c.el.style.transform =
        "translate(-50%,-50%) translate3d(" +
        (p.x + px * drift).toFixed(1) +
        "px," +
        (p.y + py * drift * 0.4).toFixed(1) +
        "px," +
        p.z.toFixed(1) +
        "px)" +
        " rotateY(" +
        (p.ry + tY).toFixed(2) +
        "deg) rotateX(" +
        (4 + tX).toFixed(2) +
        "deg) rotateZ(" +
        p.rz.toFixed(2) +
        "deg)";
      c.el.style.opacity = Math.max(0, Math.min(1, p.o)).toFixed(3);
      if (c.dim)
        c.dim.style.opacity = Math.max(0, Math.min(0.9, p.d)).toFixed(3);
      if (c.sheen)
        c.sheen.style.opacity = isFront ? (0.6 + px * 0.4).toFixed(2) : "0.25";
      if (c.chrome) {
        c.chrome.style.opacity = isFront ? "1" : "0";
        c.chrome.style.pointerEvents = isFront ? "auto" : "none";
      }
      if (isFront) paintMeter(c);
      if (c.tc && isFront)
        c.tc.textContent =
          formatTimecode(t) + " / " + formatTimecode(c.duration);
      drawFootage(c, isFront);
      if (c.prog)
        c.prog.style.width = isFront
          ? ((t / c.duration) * 100).toFixed(2) + "%"
          : "0%";
    });

    if (front) {
      const lines = Array.from(
        blocks[order[0]].querySelectorAll<HTMLElement>("[data-at]"),
      );
      let active = -1;
      lines.forEach((p, i) => {
        if (t >= parseFloat(p.getAttribute("data-at") ?? "0")) active = i;
      });
      lines.forEach((p, i) => {
        const spoken = i === active;
        p.style.opacity = spoken ? LINE_SPOKEN_OPACITY : LINE_UPCOMING_OPACITY;
        p.style.transform = spoken ? "none" : LINE_UPCOMING_SHIFT;
      });
    }
  };

  const frame = () => {
    try {
      tick(performance.now());
    } catch (e) {
      console.error("voice-deck: " + (e instanceof Error ? e.stack : e));
    }
    raf = requestAnimationFrame(frame);
  };

  const onMove = (e: PointerEvent | Touch) => {
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    const cl = (v: number) => Math.max(-1, Math.min(1, v));
    tpx = cl(((e.clientX - r.left) / r.width - 0.5) * 2);
    tpy = cl(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const onPointerMove = (e: PointerEvent) => onMove(e);
  const onTouchMove = (e: TouchEvent) => {
    if (e.touches?.[0]) onMove(e.touches[0]);
  };

  stage = root.querySelector<HTMLElement>("[data-stage]");
  grid = root.querySelector<HTMLElement>("[data-grid]");
  tstack = root.querySelector<HTMLElement>("[data-tstack]");
  roster = root.querySelector<HTMLElement>("[data-roster]");

  root.style.setProperty("--acc", accent);

  if (stage && tstack) {
    const want = Math.max(1, Math.min(8, props.previewCount ?? 1));
    const baseSlabs = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-slab]:not([data-clone])"),
    );
    const baseBlocks = Array.from(
      tstack.querySelectorAll<HTMLElement>("[data-tblock]:not([data-clone])"),
    );
    const names = [
      "Eric Bihr",
      "Second voice",
      "Third voice",
      "Fourth voice",
      "Fifth voice",
      "Sixth voice",
      "Seventh voice",
      "Eighth voice",
    ];

    for (let i = baseSlabs.length; i < want; i++) {
      const s = baseSlabs[i % baseSlabs.length].cloneNode(true) as HTMLElement;
      s.setAttribute("data-clone", "1");
      s.setAttribute("data-name", names[i] || "Voice " + (i + 1));
      if (i % 2 === 1) s.setAttribute("data-ar", "0.5625");
      s.style.transform = "";
      s.style.opacity = "";
      Array.from(s.querySelectorAll<HTMLElement>("[data-face]")).forEach(
        (f) => {
          f.style.filter = "";
        },
      );
      const sc = s.querySelector<HTMLElement>("[data-chrome]");
      if (sc) sc.style.opacity = "0";
      const sp = s.querySelector<HTMLElement>("[data-prog]");
      if (sp) sp.style.width = "0";
      stage.appendChild(s);
      const b = baseBlocks[i % baseBlocks.length].cloneNode(
        true,
      ) as HTMLElement;
      b.setAttribute("data-clone", "1");
      tstack.appendChild(b);
    }

    cards = Array.from(stage.querySelectorAll<HTMLElement>("[data-slab]"))
      .slice(0, want)
      .map((el, i) => ({
        el,
        i,
        canvas: el.querySelector<HTMLCanvasElement>("[data-canvas]"),
        video: el.querySelector<HTMLVideoElement>("[data-video]"),
        face: el.querySelector<HTMLElement>("[data-face]"),
        dim: el.querySelector<HTMLElement>("[data-dim]"),
        prog: el.querySelector<HTMLElement>("[data-prog]"),
        chrome: el.querySelector<HTMLElement>("[data-chrome]"),
        sound: el.querySelector<HTMLElement>("[data-sound]"),
        tc: el.querySelector<HTMLElement>("[data-tc]"),
        sheen: el.querySelector<HTMLElement>("[data-sheen]"),
        ar: parseFloat(el.getAttribute("data-ar") ?? "1.777") || 1.777,
        duration: parseFloat(el.getAttribute("data-duration") ?? "14") || 14,
        cur: { x: 0, y: 0, z: 0, ry: 0, rz: 0, o: 1, d: i === 0 ? 0 : 0.6 },
        vel: { x: 0, y: 0, z: 0, ry: 0, rz: 0, o: 0, d: 0 },
      }));

    blocks = Array.from(
      tstack.querySelectorAll<HTMLElement>("[data-tblock]"),
    ).slice(0, want);

    Array.from(stage.querySelectorAll("[data-slab]"))
      .slice(want)
      .forEach((el) => el.remove());
    Array.from(tstack.querySelectorAll("[data-tblock]"))
      .slice(want)
      .forEach((el) => el.remove());

    n = cards.length;
    order = cards.map((_, i) => i);
    flying = null;
    flyT = 0;
    t = 0;
    paused = false;
    sound = false;
    px = 0;
    py = 0;
    tpx = 0;
    tpy = 0;

    blocks.forEach((b, i) => {
      const front = i === 0;
      b.style.position = front ? "relative" : "absolute";
      b.style.inset = front ? "auto" : "0";
      b.style.opacity = front ? "1" : "0";
      Array.from(b.querySelectorAll<HTMLElement>("[data-at]")).forEach((p) => {
        p.style.opacity = front
          ? LINE_SPOKEN_OPACITY
          : LINE_UPCOMING_OPACITY;
        p.style.transform = front ? "none" : LINE_UPCOMING_SHIFT;
      });
    });

    paintSound();
    if (stage) stage.style.cursor = "pointer";
    if (stage) {
      stage.onclick = (e) => {
        const hit = (el: HTMLElement | null, min?: number) => {
          if (!el) return false;
          const r = el.getBoundingClientRect();
          const gx = min ? Math.max(0, (min - r.width) / 2) : 0;
          const gy = min ? Math.max(0, (min - r.height) / 2) : 0;
          return (
            e.clientX >= r.left - gx &&
            e.clientX <= r.right + gx &&
            e.clientY >= r.top - gy &&
            e.clientY <= r.bottom + gy
          );
        };
        const front = cards[order[0]];
        if (front && hit(front.sound, 44)) {
          sound = !sound;
          paintSound();
          cards.forEach((k) => {
            if (k.video) k.video.muted = !(sound && order.indexOf(k.i) === 0);
          });
          return;
        }
        if (front && hit(front.el)) {
          togglePause();
          return;
        }
        if (n > 1) advance();
      };
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    buildRoster();
    remeasure();
    ro = new ResizeObserver(() => measure());
    ro.observe(root);
    cards.forEach((c) => {
      const pose = slotPose(order.indexOf(c.i));
      c.cur.x = pose.x;
      c.cur.y = pose.y;
      c.cur.z = pose.z;
      c.cur.ry = pose.ry;
      c.cur.rz = pose.rz;
      c.cur.o = pose.o;
      c.cur.d = pose.d;
    });
    onFront();

    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  return {
    pause() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      cards.forEach((c) => c.video?.pause());
    },
    resume() {
      wireFootage();
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
      const front = cards[order[0]];
      if (!paused && front?.video?.src) front.video.play().catch(() => {});
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      if (ro) ro.disconnect();
      if (root) {
        Array.from(root.querySelectorAll("[data-clone]")).forEach((el) =>
          el.remove(),
        );
        const t = tstack?.querySelector<HTMLElement>("[data-tblock]");
        if (t) {
          t.style.position = "relative";
          t.style.opacity = "1";
          t.style.inset = "auto";
        }
        cards.forEach((c) => {
          if (c.video) {
            c.video.pause();
            c.video.src = "";
          }
        });
      }
    },
  };
};
