import type { ToyMount } from "./types";
import { readAccent, readToken } from "./accent";
import { createDwellReporter } from "./dwell";

type Props = Record<string, never>;

export const mountServicesDial: ToyMount<Props> = (root) => {
  let idx = Number(root.dataset.active) || 0;
  const dwell = createDwellReporter(root, "service_viewed", "service");

  const serviceSlug = (i: number) =>
    root
      .querySelector<HTMLElement>(
        `[data-order-panel="${i}"] [data-cgd-goal-service]`,
      )
      ?.getAttribute("data-cgd-goal-service") ?? null;
  let faqOpen = 0;
  let a = idx * (Math.PI / 2);
  let target = a;
  let v = 0;
  let dragging = false;
  let flash = 0;
  let ny: number | null = null;
  let grab = 0;
  let raf: number | undefined;
  let dead = false;
  let paused = false;
  let calm = 0;
  let lastRowTarget = 0;
  let ro: ResizeObserver | null = null;
  let odoTimer = 0;
  let odoLive: Array<{ el: HTMLElement; text: string }> = [];

  const TAU = Math.PI * 2;
  const Q = Math.PI / 2;
  const ELBOW_DROP = 0.74;
  const CALM_FRAMES = 30;
  const STILL = 0.0005;
  const ODO_SETTLE_MS = 660;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cv = root.querySelector<HTMLCanvasElement>('[data-ref="dialCanvas"]');
  const wrap = root.querySelector<HTMLDivElement>('[data-ref="dialWrap"]');
  const overlay = root.querySelector<HTMLCanvasElement>('[data-ref="overlay"]');
  const botLabel = root.querySelector<HTMLDivElement>('[data-ref="botLabel"]');
  const band = root.querySelector<HTMLDivElement>('[data-ref="band"]');
  const faqBox = root.querySelector<HTMLDivElement>('[data-ref="faqBox"]');
  const mainRow = root.querySelector<HTMLDivElement>('[data-ref="mainRow"]');
  const dialCol = root.querySelector<HTMLDivElement>('[data-ref="dialCol"]');
  const orderCol = root.querySelector<HTMLDivElement>('[data-ref="orderCol"]');
  const symptomLabels = [
    root.querySelector<HTMLDivElement>('[data-symptom="0"]'),
    root.querySelector<HTMLDivElement>('[data-symptom="1"]'),
    root.querySelector<HTMLDivElement>('[data-symptom="2"]'),
    root.querySelector<HTMLDivElement>('[data-symptom="3"]'),
  ];
  const valuePanels = [0, 1, 2, 3].map((i) =>
    [".services__time-value", ".services__price-value"].map((sel) => {
      const el = root.querySelector<HTMLElement>(
        `[data-order-panel="${i}"] ${sel}`,
      );
      return el ? { el, text: el.textContent ?? "" } : null;
    }),
  );

  function getContext(
    canvasEl: HTMLCanvasElement,
    unitW: number,
    unitH?: number,
  ): CanvasRenderingContext2D | null {
    const w = canvasEl.clientWidth;
    const h = canvasEl.clientHeight;
    if (!w || !h) return null;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pw = Math.max(1, Math.round(w * dpr));
    const ph = Math.max(1, Math.round(h * dpr));
    if (canvasEl.width !== pw || canvasEl.height !== ph) {
      canvasEl.width = pw;
      canvasEl.height = ph;
    }
    const ctx = canvasEl.getContext("2d");
    if (!ctx) return null;
    const s = pw / unitW;
    ctx.setTransform(s, 0, 0, unitH ? ph / unitH : s, 0, 0);
    ctx.clearRect(0, 0, unitW, unitH || unitW);
    return ctx;
  }

  let dialUnit = 600;
  let dialWidth = 0;

  function draw(i: number): void {
    if (!cv) return;
    if (cv.clientWidth !== dialWidth) {
      dialWidth = cv.clientWidth;
      dialUnit = Number(readToken(root, "--svc-dial-unit", "600")) || 600;
    }
    const c = getContext(cv, dialUnit);
    if (!c) return;
    const acc = readAccent(root);
    const line = readToken(root, "--dial-line", "rgba(255,255,255,.10)");
    const lineSoft = readToken(
      root,
      "--dial-line-soft",
      "rgba(255,255,255,.065)",
    );
    const lineStrong = readToken(
      root,
      "--dial-line-strong",
      "rgba(255,255,255,.22)",
    );
    const C = dialUnit / 2;
    const ang = a;
    const pt = (angle: number, r: number): [number, number] => [
      C + Math.sin(angle) * r,
      C - Math.cos(angle) * r,
    ];

    c.globalAlpha = 0.06 + flash * 0.05;
    c.strokeStyle = acc;
    c.lineWidth = 61;
    c.beginPath();
    c.arc(
      C,
      C,
      183.5,
      i * Q - Q / 2 - Math.PI / 2,
      i * Q + Q / 2 - Math.PI / 2,
    );
    c.stroke();
    c.globalAlpha = 1;
    c.lineWidth = 1;

    c.strokeStyle = line;
    c.beginPath();
    c.arc(C, C, 232, 0, TAU);
    c.stroke();
    c.strokeStyle = lineSoft;
    c.beginPath();
    c.arc(C, C, 152, 0, TAU);
    c.stroke();

    c.strokeStyle = lineSoft;
    for (let j = 0; j < 48; j++) {
      const angle = (j / 48) * TAU;
      const [x1, y1] = pt(angle, 220);
      const [x2, y2] = pt(angle, 231);
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    }

    c.strokeStyle = acc;
    c.globalAlpha = 0.4;
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(C, C, 232, i * Q - Q / 2 - Math.PI / 2, i * Q + Q / 2 - Math.PI / 2);
    c.stroke();
    c.globalAlpha = 1;
    c.lineWidth = 1;

    for (let j = 0; j < 4; j++) {
      const angle = j * Q;
      const on = j === i;
      c.strokeStyle = on ? acc : lineStrong;
      c.lineWidth = on ? 2 : 1.2;
      const [x1, y1] = pt(angle, 202);
      const [x2, y2] = pt(angle, 232);
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    }
    c.lineWidth = 1;

    const span = 0.42;
    c.strokeStyle = lineStrong;
    c.beginPath();
    c.arc(C, C, 238, ang - span - Math.PI / 2, ang + span - Math.PI / 2);
    c.stroke();
    for (let j = -3; j <= 3; j++) {
      const angle = ang + (j / 3) * span;
      const [x1, y1] = pt(angle, 238);
      const [x2, y2] = pt(angle, 247);
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    }

    const [ax, ay] = pt(ang, 156);
    const [bx, by] = pt(ang, 226);
    c.strokeStyle = acc;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(bx, by);
    c.stroke();
    c.save();
    c.translate(C, C);
    c.rotate(ang);
    c.translate(0, -258);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(8.5, -15);
    c.lineTo(-8.5, -15);
    c.closePath();
    c.fillStyle = acc;
    c.fill();
    c.restore();
    c.fillStyle = acc;
    c.beginPath();
    c.arc(ax, ay, 3.2, 0, TAU);
    c.fill();
    c.lineWidth = 1;
  }

  const faqRows = (): Element[] =>
    faqBox ? [...faqBox.querySelectorAll(`[data-faq-panel="${idx}"] > *`)] : [];

  function wire(): boolean {
    if (!overlay || !faqBox || !band || !faqRows().length) return false;
    const c = getContext(overlay, overlay.clientWidth, overlay.clientHeight);
    if (!c) return false;
    const acc = readAccent(root);
    const line = readToken(root, "--dial-line", "rgba(255,255,255,.10)");
    const lineSoft = readToken(
      root,
      "--dial-line-soft",
      "rgba(255,255,255,.065)",
    );
    const O = overlay.getBoundingClientRect();
    const k = overlay.offsetWidth ? O.width / overlay.offsetWidth : 1;
    const m = (el: Element) => {
      const b = el.getBoundingClientRect();
      return {
        l: (b.left - O.left) / k,
        r: (b.right - O.left) / k,
        t: (b.top - O.top) / k,
        b: (b.bottom - O.top) / k,
        cx: ((b.left + b.right) / 2 - O.left) / k,
        cy: ((b.top + b.bottom) / 2 - O.top) / k,
      };
    };
    const W = O.width / k;

    if (mainRow && dialCol && orderCol) {
      const dc = m(dialCol.firstElementChild || dialCol);
      const oc = m(orderCol);
      if (oc.t - dc.t >= 40) return false;
      const mr = m(mainRow);
      c.strokeStyle = line;
      c.lineWidth = 1;
      const x = Math.round((dc.r + oc.l) / 2) + 0.5;
      c.beginPath();
      c.moveTo(x, mr.t);
      c.lineTo(x, mr.b);
      c.stroke();
    }

    const rows = faqRows().map((el) => {
      const first = el.firstElementChild;
      return first ? m(first).cy : 0;
    });
    const bandM = m(band);
    const boxM = m(faqBox);
    const lab = botLabel ? m(botLabel) : null;
    const inset = Math.min(48, W * 0.03);

    const startX = lab ? lab.cx : bandM.cx;
    const startY =
      (lab ? lab.b : bandM.t) + Math.max(16, Math.min(26, W * 0.014));
    const gut = Math.max(18, Math.min(60, boxM.l * 0.4));
    const busX = Math.max(2, boxM.l - gut);
    const nodeEnd = boxM.l - gut * 0.4;
    const rr = Math.min(9, gut * 0.3);
    const elbowY = startY + Math.max(rr * 2, (bandM.b - startY) * ELBOW_DROP);
    const rowTarget = rows[faqOpen] ?? rows[0];
    if (ny == null) ny = rowTarget;
    const drift =
      Math.abs(rowTarget - ny) + Math.abs(rowTarget - lastRowTarget);
    lastRowTarget = rowTarget;
    ny += (rowTarget - ny) * 0.17;

    const route = (endY: number, node: boolean) => {
      c.beginPath();
      c.moveTo(startX, startY);
      c.arcTo(startX, elbowY, busX, elbowY, rr);
      c.arcTo(busX, elbowY, busX, endY, rr);
      if (node) {
        c.arcTo(busX, endY, nodeEnd, endY, rr);
        c.lineTo(nodeEnd - 7, endY);
      } else c.lineTo(busX, endY);
      c.stroke();
    };

    c.lineWidth = 1;
    c.strokeStyle = lineSoft;
    const by = Math.round(bandM.cy) + 0.5;
    c.beginPath();
    c.moveTo(inset * 2, by);
    c.lineTo(startX - 14, by);
    c.stroke();
    c.beginPath();
    c.moveTo(startX + 14, by);
    c.lineTo(W, by);
    c.stroke();

    c.strokeStyle = line;
    route(rows[rows.length - 1] + 36, false);
    for (const r of rows) {
      c.beginPath();
      c.moveTo(busX - 6, r);
      c.lineTo(busX + 5, r);
      c.stroke();
    }

    c.strokeStyle = acc;
    c.globalAlpha = 0.75;
    c.lineWidth = 1.6;
    route(ny, true);
    c.globalAlpha = 1;
    c.fillStyle = acc;
    c.fillRect(nodeEnd - 7, ny - 3.5, 7, 7);
    c.fillRect(startX - 3.5, startY - 3.5, 7, 7);
    return drift > 0.1;
  }

  function getAngle(e: PointerEvent): number {
    if (!cv) return 0;
    const r = cv.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    return Math.atan2(x, -y);
  }

  function nearAngle(want: number): number {
    return a + ((((want - a) % TAU) + TAU * 1.5) % TAU) - Math.PI;
  }

  function updateLabelColors(): void {
    const acc = readAccent(root);
    const dim = readToken(root, "--ink-4", "rgba(230,236,234,.5)");
    for (let i = 0; i < 4; i++) {
      const label = symptomLabels[i];
      if (label) {
        label.style.color = i === idx ? acc : dim;
      }
    }
  }

  const settleOdo = (): void => {
    if (odoTimer) window.clearTimeout(odoTimer);
    odoTimer = 0;
    for (const { el, text } of odoLive) el.textContent = text;
    odoLive = [];
  };

  const isDigit = (ch: string): boolean => ch >= "0" && ch <= "9";

  const makeSpan = (cls: string, text?: string): HTMLSpanElement => {
    const s = document.createElement("span");
    s.className = cls;
    if (text !== undefined) s.textContent = text;
    return s;
  };

  const forceReflow = (node: HTMLElement): number => node.offsetWidth;

  function buildOdo(el: HTMLElement, from: string, to: string): void {
    const shorter = Math.min(from.length, to.length);
    let pre = 0;
    while (pre < shorter && from[pre] === to[pre]) pre++;
    let suf = 0;
    while (
      suf < shorter - pre &&
      from[from.length - 1 - suf] === to[to.length - 1 - suf]
    )
      suf++;

    const fromMid = from.slice(pre, from.length - suf);
    const toMid = to.slice(pre, to.length - suf);

    const box = makeSpan("svc-odo");
    if (pre) box.append(to.slice(0, pre));

    type Roll = { reel: HTMLElement; cells: number; up: boolean };
    type Fade = { el: HTMLElement; grow: boolean; w: number };
    type Swap = {
      el: HTMLElement;
      oldEl: HTMLElement;
      newEl: HTMLElement;
      oldW: number;
      newW: number;
    };
    const rolls: Roll[] = [];
    const fades: Fade[] = [];
    const swaps: Swap[] = [];

    const slots = Math.max(fromMid.length, toMid.length);
    for (let i = 0; i < slots; i++) {
      const o = fromMid[i];
      const n = toMid[i];
      if (o !== undefined && n !== undefined) {
        if (o === n) {
          box.append(o);
          continue;
        }
        if (isDigit(o) && isDigit(n)) {
          const lo = Math.min(Number(o), Number(n));
          const hi = Math.max(Number(o), Number(n));
          const slot = makeSpan("svc-odo__slot");
          const reel = makeSpan("svc-odo__reel");
          for (let d = lo; d <= hi; d++) {
            reel.append(makeSpan("svc-odo__cell", String(d)));
          }
          slot.append(reel);
          box.append(slot);
          rolls.push({ reel, cells: hi - lo + 1, up: Number(n) > Number(o) });
          continue;
        }
        const swap = makeSpan("svc-odo__swap");
        const oldEl = makeSpan("svc-odo__old", o);
        const newEl = makeSpan("svc-odo__new", n);
        swap.append(oldEl, newEl);
        box.append(swap);
        swaps.push({ el: swap, oldEl, newEl, oldW: 0, newW: 0 });
        continue;
      }
      if (o !== undefined) {
        const out = makeSpan("svc-odo__out", o);
        box.append(out);
        fades.push({ el: out, grow: false, w: 0 });
      } else if (n !== undefined) {
        const grown = makeSpan("svc-odo__in", n);
        box.append(grown);
        fades.push({ el: grown, grow: true, w: 0 });
      }
    }

    if (suf) box.append(to.slice(to.length - suf));

    el.textContent = "";
    el.append(box);

    for (const f of fades) f.w = f.el.offsetWidth;
    for (const s of swaps) {
      s.oldW = s.oldEl.offsetWidth;
      s.newW = s.newEl.offsetWidth;
    }

    for (const r of rolls) {
      r.reel.style.translate = r.up ? "0 0" : `0 ${1 - r.cells}em`;
    }
    for (const f of fades) {
      f.el.style.width = f.grow ? "0px" : `${f.w}px`;
      if (f.grow) f.el.style.opacity = "0";
    }
    for (const s of swaps) {
      s.el.style.width = `${s.oldW}px`;
      s.newEl.style.opacity = "0";
    }

    forceReflow(box);
    box.classList.add("svc-odo--live");

    for (const r of rolls) {
      r.reel.style.translate = r.up ? `0 ${1 - r.cells}em` : "0 0";
    }
    for (const f of fades) {
      f.el.style.width = f.grow ? `${f.w}px` : "0px";
      f.el.style.opacity = f.grow ? "1" : "0";
    }
    for (const s of swaps) {
      s.el.style.width = `${s.newW}px`;
      s.oldEl.style.opacity = "0";
      s.newEl.style.opacity = "1";
    }
  }

  function rollValues(prevIdx: number, nextIdx: number): void {
    settleOdo();
    if (reduced) return;
    const prevVals = valuePanels[prevIdx];
    const nextVals = valuePanels[nextIdx];
    if (!prevVals || !nextVals) return;
    for (let k = 0; k < nextVals.length; k++) {
      const prev = prevVals[k];
      const next = nextVals[k];
      if (!prev || !next || prev.text === next.text) continue;
      buildOdo(next.el, prev.text, next.text);
      odoLive.push({ el: next.el, text: next.text });
    }
    if (odoLive.length) odoTimer = window.setTimeout(settleOdo, ODO_SETTLE_MS);
  }

  const onMove = (e: PointerEvent): void => {
    if (dragging) {
      target = nearAngle(getAngle(e) + grab);
    }
  };

  const onUp = (): void => {
    dragging = false;
    target = Math.round((a + v * 5) / Q) * Q;
    if (wrap) wrap.style.cursor = "grab";
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
  };

  const onDown = (e: PointerEvent): void => {
    dragging = true;
    poke();
    grab = a - getAngle(e);
    if (wrap) {
      wrap.style.cursor = "grabbing";
      wrap.focus();
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    e.preventDefault();
  };

  const onKey = (e: KeyboardEvent): void => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      target = Math.round(a / Q) * Q + Q;
      poke();
      e.preventDefault();
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      target = Math.round(a / Q) * Q - Q;
      poke();
      e.preventDefault();
    }
  };

  const pickHandlers: Array<(e: Event) => void> = [];

  const openFaqRow = (e: Event): void => {
    const row = (e.target as Element | null)?.closest<HTMLElement>(
      "[data-faq-row]",
    );
    if (!row) return;
    const next = Number(row.dataset.faqRow);
    if (next === faqOpen) return;
    faqOpen = next;
    faqBox?.setAttribute("data-open", String(next));
    poke();
  };

  for (let i = 0; i < 4; i++) {
    pickHandlers[i] = () => {
      target = nearAngle(i * Q);
      poke();
    };
  }

  const schedule = (): void => {
    if (raf === undefined && !dead && !paused)
      raf = requestAnimationFrame(tick);
  };

  const poke = (): void => {
    calm = 0;
    schedule();
  };

  function tick(): void {
    raf = undefined;
    if (dead) return;
    const k = dragging ? 0.34 : 0.13;
    const damp = dragging ? 0.6 : 0.74;
    v += (target - a) * k;
    v *= damp;
    a += v;
    const newIdx = ((Math.round(a / Q) % 4) + 4) % 4;
    if (newIdx !== idx) {
      flash = 1;
      const prevIdx = idx;
      idx = newIdx;
      root.dataset.active = String(idx);
      dwell.focus(serviceSlug(idx), idx);
      updateLabelColors();
      rollValues(prevIdx, idx);
    }
    flash *= 0.9;
    draw(idx);
    const wiring = wire();
    const moving =
      dragging ||
      wiring ||
      Math.abs(target - a) > STILL ||
      Math.abs(v) > STILL ||
      flash > 0.01;
    calm = moving ? 0 : calm + 1;
    if (calm < CALM_FRAMES) schedule();
  }

  if (wrap) {
    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("keydown", onKey);
  }

  for (let i = 0; i < 4; i++) {
    const label = symptomLabels[i];
    const handler = pickHandlers[i];
    if (label && handler) {
      label.addEventListener("click", handler);
    }
  }

  if (faqBox) {
    faqBox.addEventListener("mouseover", openFaqRow);
    faqBox.addEventListener("click", openFaqRow);
  }

  root.dataset.active = String(idx);
  dwell.focus(serviceSlug(idx), idx);
  updateLabelColors();
  ro = new ResizeObserver(() => poke());
  ro.observe(root);
  schedule();

  return {
    pause() {
      paused = true;
      if (raf !== undefined) {
        cancelAnimationFrame(raf);
        raf = undefined;
      }
    },
    resume() {
      paused = false;
      poke();
    },
    destroy() {
      dead = true;
      dwell.destroy();
      settleOdo();
      if (ro) ro.disconnect();
      if (raf !== undefined) cancelAnimationFrame(raf);
      if (wrap) {
        wrap.removeEventListener("pointerdown", onDown);
        wrap.removeEventListener("keydown", onKey);
      }
      for (let i = 0; i < 4; i++) {
        const label = symptomLabels[i];
        const handler = pickHandlers[i];
        if (label && handler) {
          label.removeEventListener("click", handler);
        }
      }
      if (faqBox) {
        faqBox.removeEventListener("mouseover", openFaqRow);
        faqBox.removeEventListener("click", openFaqRow);
      }
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    },
  };
};
