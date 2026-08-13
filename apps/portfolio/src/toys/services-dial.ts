import type { ToyMount } from "./types";
import { readAccent, readToken } from "./accent";

type Props = {
  startAt: string;
  showPrices: boolean;
  onSelect?: (index: number) => void;
};

type Symptom = {
  nameA: string;
  nameB: string;
  quote: string;
  gain: string;
  items: string[];
  time: string;
  price: string;
  subj: string;
  faq: Array<{ q: string; tag: string; a: string; d1: string; d2: string }>;
};

export const SYMPTOMS: Symptom[] = [
  {
    nameA: "SAAS & MVP",
    nameB: "PRODUCT BUILDS",
    quote: "“We've been two weeks from launch since March.”",
    gain: "You end up with a product real users can pay for — not another demo. An idea, a Figma file or a stalled repo becomes a deployed Next.js SaaS running on your infrastructure, under your accounts.",
    items: [
      "DATA MODEL & TYPED API",
      "AUTH, ROLES & STRIPE BILLING",
      "ADMIN PANEL YOU CAN RUN",
      "CI/CD, STAGING & PROD",
      "ERROR TRACKING + ALERTS",
      "HANDOVER DOC & WALKTHROUGH",
    ],
    time: "4–8 WEEKS",
    price: "$6,000",
    subj: "SaaS / MVP build",
    faq: [
      {
        q: "We already have a half-built app. Do you start over?",
        tag: "SCOPE",
        a: "Almost never. I read the repo before quoting and tell you what is worth keeping, what needs rewriting and what each costs — in writing, before anyone touches main.",
        d1: "REPO READ BEFORE THE QUOTE",
        d2: "KEEP / REWRITE CALL PER AREA",
      },
      {
        q: "Isn't one developer a risk for something this size?",
        tag: "RISK",
        a: "Everything lands in your repo, your cloud and your Stripe from day one, documented as it ships. If I vanish, the next developer reads the handover doc and keeps going.",
        d1: "YOUR ACCOUNTS FROM DAY ONE",
        d2: "HANDOVER DOC + RECORDED WALKTHROUGH",
      },
      {
        q: "What if the scope changes halfway through?",
        tag: "MONEY",
        a: "It usually does. New work is priced as a short written addendum before I build it, so the final invoice is a number you already approved.",
        d1: "FIXED PRICE PER MILESTONE",
        d2: "NO RETAINER LOCK-IN",
      },
      {
        q: "How much of our time does this take?",
        tag: "CADENCE",
        a: "One 30-minute call a week and quick answers when I'm blocked. Every Friday you get a deployed preview link instead of a status email.",
        d1: "30 MINUTES A WEEK",
        d2: "FRIDAY PREVIEW LINK",
      },
    ],
  },
  {
    nameA: "INTERFACES",
    nameB: "& MOTION",
    quote: "“It works, but next to our competitor it feels cheap.”",
    gain: "You stop losing signups to a better-looking rival. Pixel-faithful Figma-to-React, plus the motion layer that makes software feel expensive — fast on a mid-range Android, not just your laptop.",
    items: [
      "FIGMA → REACT, PIXEL-FAITHFUL",
      "DOCUMENTED COMPONENT LIBRARY",
      "360PX → ULTRAWIDE",
      "60FPS MOTION BUDGET",
      "WCAG 2.2 AA CONTRAST & FOCUS",
      "CORE WEB VITALS IN GREEN",
    ],
    time: "2–4 WEEKS",
    price: "$3,500",
    subj: "Interface & motion work",
    faq: [
      {
        q: "Our designer left — can you work from what we have?",
        tag: "SOURCE",
        a: "Yes. Figma, a Sketch export, or just the live site and screenshots. Where the source is missing states, I design them and get them approved before building.",
        d1: "FIGMA / SKETCH / LIVE SITE",
        d2: "MISSING STATES DESIGNED, THEN APPROVED",
      },
      {
        q: "Will it still feel fast on a cheap Android phone?",
        tag: "SPEED",
        a: "That's the device I test on, not my laptop. Motion runs inside a 60fps budget and Core Web Vitals are measured throttled before handover.",
        d1: "60FPS MOTION BUDGET",
        d2: "CWV MEASURED ON THROTTLED MOBILE",
      },
      {
        q: "Do we get components, or just the pages?",
        tag: "HANDOFF",
        a: "A documented component library in your repo — named, typed, every state built — so your team ships the next ten screens without me.",
        d1: "TYPED + DOCUMENTED LIBRARY",
        d2: "360PX → ULTRAWIDE",
      },
      {
        q: "Can you match our brand without a design system?",
        tag: "SYSTEM",
        a: "I derive one as I go: type scale, spacing, colour roles and motion rules, written into the repo so the next screen doesn't drift.",
        d1: "TOKENS WRITTEN DOWN",
        d2: "WCAG 2.2 AA CONTRAST + FOCUS",
      },
    ],
  },
  {
    nameA: "AI AUTOMATION",
    nameB: "& INTEGRATIONS",
    quote: "“Two people spend every morning copy-pasting between tools.”",
    gain: "You get those mornings back. The manual work between your tools moves to an LLM pipeline that logs every decision, asks a human when it isn't sure, and pages you when it fails instead of failing quietly.",
    items: [
      "LLM WORKFLOWS ON YOUR DATA",
      "DOCUMENT & SUPPORT TRIAGE",
      "META GRAPH + STRIPE PIPELINES",
      "IDEMPOTENT WEBHOOKS, RETRIES",
      "HUMAN APPROVAL STEPS",
      "COST CEILING PER RUN",
    ],
    time: "1–3 WEEKS",
    price: "$2,500",
    subj: "AI automation / integration",
    faq: [
      {
        q: "Where does our data actually go?",
        tag: "DATA",
        a: "Into your accounts, through API keys you own, with training opt-out on by default. Every place data leaves your infrastructure is written down before it runs in production.",
        d1: "YOUR KEYS, YOUR STORAGE",
        d2: "TRAINING OPT-OUT BY DEFAULT",
      },
      {
        q: "What happens when the model gets it wrong?",
        tag: "TRUST",
        a: "Anything touching money or a customer stops for a human. Every run is logged with its inputs and output, so a bad answer is replayable instead of a mystery.",
        d1: "HUMAN APPROVAL ON MONEY PATHS",
        d2: "FULL RUN LOGS, REPLAYABLE",
      },
      {
        q: "Will it break when a tool changes its API?",
        tag: "UPKEEP",
        a: "Integrations are versioned, idempotent and retried, and they page you when a provider changes shape. Loud failure beats work silently skipped.",
        d1: "IDEMPOTENT + RETRIED",
        d2: "ALERTS ON PROVIDER DRIFT",
      },
      {
        q: "How do we know what it costs to run?",
        tag: "COST",
        a: "Each workflow gets a cost ceiling per run and a dashboard of spend against work done, so the saving is a number you can check rather than a promise.",
        d1: "COST CEILING PER RUN",
        d2: "SPEND VS WORK DASHBOARD",
      },
    ],
  },
  {
    nameA: "AUDITS",
    nameB: "& RESCUES",
    quote: "“The only person who understood the codebase left in April.”",
    gain: "You get your own codebase back in writing: what is solid, what is rotting, what it costs to fix. A week of forensic reading, then a costed roadmap any developer — me or yours — can execute.",
    items: [
      "FORENSIC READ OF THE REPO",
      "CORE WEB VITALS & BUNDLE WEIGHT",
      "SECURITY & DEPENDENCY RISK",
      "ACCESSIBILITY PASS",
      "KEEP / REWRITE VERDICT",
      "COSTED FIX ROADMAP",
    ],
    time: "3–5 DAYS",
    price: "$900",
    subj: "Audit / rescue",
    faq: [
      {
        q: "Can you read a codebase cold, with nobody left to ask?",
        tag: "COLD READ",
        a: "That's the job. I work from the repo, the deploy config and the database; what the code can't answer goes in the report as a risk, not a guess.",
        d1: "REPO + INFRA + DATABASE",
        d2: "OPEN QUESTIONS LISTED AS RISKS",
      },
      {
        q: "Do you rewrite it, or just tell us it's bad?",
        tag: "VERDICT",
        a: "Neither alone. Every area gets a keep / refactor / rewrite call with a cost and a reason, so you can argue with the reasoning instead of a vibe.",
        d1: "PER-AREA VERDICT",
        d2: "COST AGAINST EACH FIX",
      },
      {
        q: "Can our own developers execute the roadmap?",
        tag: "OWNERSHIP",
        a: "It's written for them: ordered, costed, risky items flagged. Hiring me for the fixes is an option, not the point of the document.",
        d1: "ORDERED + COSTED ROADMAP",
        d2: "NO LOCK-IN",
      },
      {
        q: "How fast do we know if it's salvageable?",
        tag: "SPEED",
        a: "Three to five days for the full read. If it is structurally doomed you hear that on day two, not at the end of the week.",
        d1: "3–5 DAYS END TO END",
        d2: "EARLY WARNING ON DAY TWO",
      },
    ],
  },
];

export const mountServicesDial: ToyMount<Props> = (root, props) => {
  let idx = Math.max(
    0,
    SYMPTOMS.findIndex((s) => s.nameA === (props.startAt || "")),
  );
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

  const TAU = Math.PI * 2;
  const Q = Math.PI / 2;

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

  function draw(i: number): void {
    if (!cv) return;
    const c = getContext(cv, 600);
    if (!c) return;
    const acc = readAccent(root);
    const C = 300;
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

    c.strokeStyle = "rgba(255,255,255,.10)";
    c.beginPath();
    c.arc(C, C, 232, 0, TAU);
    c.stroke();
    c.strokeStyle = "rgba(255,255,255,.05)";
    c.beginPath();
    c.arc(C, C, 152, 0, TAU);
    c.stroke();

    c.strokeStyle = "rgba(255,255,255,.075)";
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
      c.strokeStyle = on ? acc : "rgba(255,255,255,.19)";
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
    c.strokeStyle = "rgba(230,236,234,.24)";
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

  function wire(): void {
    if (!overlay || !faqBox || !band || !faqBox.children.length) return;
    const c = getContext(overlay, overlay.clientWidth, overlay.clientHeight);
    if (!c) return;
    const acc = readAccent(root);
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
    const rows = [...faqBox.children].map((el) => {
      const first = el.firstElementChild;
      return first ? m(first).cy : 0;
    });
    const bandM = m(band);
    const boxM = m(faqBox);
    const lab = botLabel ? m(botLabel) : null;
    const inset = Math.min(48, W * 0.03);

    let stacked = false;
    if (mainRow && dialCol && orderCol) {
      const dc = m(dialCol.firstElementChild || dialCol);
      const oc = m(orderCol);
      const mr = m(mainRow);
      stacked = oc.t - dc.t >= 40;
      if (!stacked) {
        c.strokeStyle = "rgba(255,255,255,.09)";
        c.lineWidth = 1;
        const x = Math.round((dc.r + oc.l) / 2) + 0.5;
        c.beginPath();
        c.moveTo(x, mr.t);
        c.lineTo(x, mr.b);
        c.stroke();
      }
    }

    const startX = lab ? lab.cx : bandM.cx;
    const startY =
      (stacked || !lab ? bandM.t : lab.b) +
      Math.max(16, Math.min(26, W * 0.014));
    const gut = Math.max(18, Math.min(60, boxM.l * 0.4));
    const busX = Math.max(2, boxM.l - gut);
    const nodeEnd = boxM.l - gut * 0.4;
    const elbowY = bandM.b + (rows[0] - bandM.b) * 0.45;
    const rr = Math.min(9, gut * 0.3);
    if (ny == null) ny = rows[faqOpen] ?? rows[0];
    ny += ((rows[faqOpen] ?? rows[0]) - ny) * 0.17;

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
    c.strokeStyle = "rgba(255,255,255,.07)";
    const by = Math.round(bandM.cy) + 0.5;
    c.beginPath();
    c.moveTo(inset * 2, by);
    c.lineTo(startX - 14, by);
    c.stroke();
    c.beginPath();
    c.moveTo(startX + 14, by);
    c.lineTo(W, by);
    c.stroke();

    c.strokeStyle = "rgba(255,255,255,.09)";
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
  };

  const onDown = (e: PointerEvent): void => {
    dragging = true;
    grab = a - getAngle(e);
    if (wrap) {
      wrap.style.cursor = "grabbing";
      wrap.focus();
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    e.preventDefault();
  };

  const onKey = (e: KeyboardEvent): void => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      target = Math.round(a / Q) * Q + Q;
      e.preventDefault();
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      target = Math.round(a / Q) * Q - Q;
      e.preventDefault();
    }
  };

  const pickHandlers: Array<(e: Event) => void> = [];
  const faqHandlers: Array<[() => void, () => void]> = [];

  for (let i = 0; i < 4; i++) {
    pickHandlers[i] = () => {
      target = nearAngle(i * Q);
    };
  }

  function tick(): void {
    if (dead) return;
    const k = dragging ? 0.34 : 0.13;
    const damp = dragging ? 0.6 : 0.74;
    v += (target - a) * k;
    v *= damp;
    a += v;
    const newIdx = ((Math.round(a / Q) % 4) + 4) % 4;
    if (newIdx !== idx) {
      flash = 1;
      idx = newIdx;
      updateLabelColors();
      props.onSelect?.(idx);
    }
    flash *= 0.9;
    draw(idx);
    wire();
    raf = requestAnimationFrame(tick);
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
    [...faqBox.children].forEach((child, i) => {
      const onEnter = () => {
        if (faqOpen !== i) {
          faqOpen = i;
        }
      };
      const onClick = () => {
        if (faqOpen !== i) {
          faqOpen = i;
        }
      };
      faqHandlers[i] = [onEnter, onClick];
      child.addEventListener("mouseenter", onEnter);
      child.addEventListener("click", onClick);
    });
  }

  updateLabelColors();
  raf = requestAnimationFrame(tick);

  return {
    pause() {
      if (raf !== undefined) {
        cancelAnimationFrame(raf);
        raf = undefined;
      }
    },
    resume() {
      if (raf === undefined && !dead) raf = requestAnimationFrame(tick);
    },
    destroy() {
      dead = true;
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
        [...faqBox.children].forEach((child, i) => {
          if (faqHandlers[i]) {
            child.removeEventListener("mouseenter", faqHandlers[i][0]);
            child.removeEventListener("click", faqHandlers[i][1]);
          }
        });
      }
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    },
  };
};
