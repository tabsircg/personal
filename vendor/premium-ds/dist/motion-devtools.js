'use client';import { Button } from './chunk-EAT7SVOQ.js';
import { Checkbox } from './chunk-3E7TQUFE.js';
import './chunk-5VSTYW2N.js';
import { Collapse } from './chunk-N2OFUMWR.js';
import './chunk-BIWQXSKQ.js';
import './motion-devtools.css';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MotionGlobalConfig, acceleratedValues, frameData } from 'motion/react';
import { jsx, jsxs } from 'react/jsx-runtime';

var CANONICAL = {
  "--duration-fast": 140,
  "--duration-base": 200,
  "--duration-slow": 300,
  "--duration-slower": 450,
  "--duration-slowest": 900,
  "--duration-spin": 600,
  "--duration-pulse": 1600
};
var DURATION_TOKENS = Object.keys(CANONICAL);
var COLLAPSED_MS = 4;
var FROZEN_MS = 6e5;
var MAX_TIMER_DELAY = 2 ** 30;
var clamp = (min, max, v) => v < min ? min : v > max ? max : v;
var hasDOM = typeof document !== "undefined" && typeof window !== "undefined";
var hasMotion = !!frameData && !!MotionGlobalConfig && acceleratedValues instanceof Set;
var state = { factor: 1, paused: false };
var options = { scaleTimers: true };
var listeners = /* @__PURE__ */ new Set();
var active = false;
var baseMs = {};
var rafId = 0;
var motionClock = 0;
var lastReal = 0;
var savedManualTiming;
var savedAccel = null;
var origSetTimeout = null;
var origSetInterval = null;
var origAnimate = null;
var trackedRates = /* @__PURE__ */ new Map();
function readBaseMs(token) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const n = raw.endsWith("ms") ? parseFloat(raw) : raw.endsWith("s") ? parseFloat(raw) * 1e3 : parseFloat(raw);
  if (isNaN(n) || n <= COLLAPSED_MS) return CANONICAL[token];
  return n;
}
function applyCssTokens() {
  const root = document.documentElement.style;
  for (const token of DURATION_TOKENS) {
    const ms = state.paused ? FROZEN_MS : baseMs[token] * state.factor;
    root.setProperty(token, `${ms}ms`);
  }
}
function clearCssTokens() {
  const root = document.documentElement.style;
  for (const token of DURATION_TOKENS) root.removeProperty(token);
}
function pumpMotionClock(real) {
  const dt = real - lastReal;
  lastReal = real;
  if (!state.paused) motionClock += dt / state.factor;
  frameData.timestamp = motionClock;
  frameData.delta = state.paused ? 1 : clamp(1, 40, dt / state.factor);
  rafId = requestAnimationFrame(pumpMotionClock);
}
function startMotionClock() {
  if (!hasMotion) return;
  savedManualTiming = MotionGlobalConfig.useManualTiming;
  MotionGlobalConfig.useManualTiming = true;
  savedAccel = [...acceleratedValues];
  acceleratedValues.clear();
  motionClock = performance.now();
  lastReal = motionClock;
  frameData.timestamp = motionClock;
  rafId = requestAnimationFrame(pumpMotionClock);
}
function stopMotionClock() {
  if (!hasMotion) return;
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  MotionGlobalConfig.useManualTiming = savedManualTiming;
  frameData.timestamp = performance.now();
  if (savedAccel) {
    for (const v of savedAccel) acceleratedValues.add(v);
    savedAccel = null;
  }
}
function scaleDelay(delay) {
  if (typeof delay !== "number" || !isFinite(delay)) return delay;
  return Math.min(delay * state.factor, MAX_TIMER_DELAY);
}
function patchTimers() {
  if (origSetTimeout) return;
  origSetTimeout = window.setTimeout;
  origSetInterval = window.setInterval;
  const nativeTimeout = origSetTimeout.bind(window);
  const nativeInterval = origSetInterval.bind(window);
  window.setTimeout = ((h, t, ...a) => nativeTimeout(h, scaleDelay(t), ...a));
  window.setInterval = ((h, t, ...a) => nativeInterval(h, scaleDelay(t), ...a));
}
function restoreTimers() {
  if (origSetTimeout) window.setTimeout = origSetTimeout;
  if (origSetInterval) window.setInterval = origSetInterval;
  origSetTimeout = origSetInterval = null;
}
function liveRate() {
  return state.paused ? 0 : 1 / state.factor;
}
function track(anim, original) {
  if (trackedRates.has(anim)) return;
  trackedRates.set(anim, original);
  const forget = () => trackedRates.delete(anim);
  anim.finished.then(forget).catch(forget);
}
function patchAnimate() {
  if (origAnimate) return;
  origAnimate = Element.prototype.animate;
  const original = origAnimate;
  Element.prototype.animate = function(...args) {
    const anim = original.apply(this, args);
    try {
      track(anim, anim.playbackRate);
      anim.playbackRate = liveRate();
    } catch {
    }
    return anim;
  };
}
function restoreAnimate() {
  if (origAnimate) Element.prototype.animate = origAnimate;
  origAnimate = null;
}
function sweepExisting() {
  const rate = liveRate();
  for (const anim of document.getAnimations()) {
    try {
      track(anim, anim.playbackRate);
      anim.playbackRate = rate;
    } catch {
    }
  }
}
function applyTrackedRates() {
  const rate = liveRate();
  for (const anim of trackedRates.keys()) {
    try {
      anim.playbackRate = rate;
    } catch {
    }
  }
}
function restoreTrackedRates() {
  for (const [anim, original] of trackedRates) {
    try {
      anim.playbackRate = original;
    } catch {
    }
  }
  trackedRates.clear();
}
function install() {
  active = true;
  baseMs = {};
  for (const token of DURATION_TOKENS) baseMs[token] = readBaseMs(token);
  applyCssTokens();
  startMotionClock();
  if (options.scaleTimers) patchTimers();
  patchAnimate();
  sweepExisting();
}
function reconfigure() {
  applyCssTokens();
  applyTrackedRates();
}
function uninstall() {
  active = false;
  clearCssTokens();
  stopMotionClock();
  restoreTimers();
  restoreAnimate();
  restoreTrackedRates();
}
function notify() {
  const snapshot = { ...state };
  for (const cb of listeners) cb(snapshot);
}
function shouldBeActive() {
  return state.factor > 1 || state.paused;
}
var motionSlowmo = {
  /** Current state (a copy). */
  get() {
    return { ...state };
  },
  /** Merge a partial state. factor is clamped to [1, 64]. */
  set(patch) {
    if (typeof patch.factor === "number") state.factor = clamp(1, 64, patch.factor);
    if (typeof patch.paused === "boolean") state.paused = patch.paused;
    if (hasDOM) {
      const wantActive = shouldBeActive();
      if (!active && wantActive) install();
      else if (active && !wantActive) uninstall();
      else if (active) reconfigure();
    }
    notify();
  },
  /** Tune engine behaviour (e.g. stop scaling timers). Applies immediately if active. */
  configure(patch) {
    if (typeof patch.scaleTimers === "boolean" && patch.scaleTimers !== options.scaleTimers) {
      options.scaleTimers = patch.scaleTimers;
      if (active) options.scaleTimers ? patchTimers() : restoreTimers();
    }
  },
  /** Convenience: back to real time and unpaused. */
  reset() {
    this.set({ factor: 1, paused: false });
  },
  /** Subscribe to state changes; returns an unsubscribe fn. */
  subscribe(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }
};
var STORAGE_KEY = "premium-ds:motion-devtools";
var fmt = (n) => Number.isInteger(n) ? String(n) : n.toFixed(1);
function GaugeGlyph() {
  return /* @__PURE__ */ jsxs("svg", { className: "mdt__glyph", width: "15", height: "15", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M12 4a8 8 0 0 1 8 8 8 8 0 0 1-.6 3",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M12 4a8 8 0 0 0-8 8 8 8 0 0 0 .6 3",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        opacity: "0.35"
      }
    ),
    /* @__PURE__ */ jsx("path", { d: "M12 12l4-2.5", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "1.6", fill: "currentColor" })
  ] });
}
function MotionDevtools({
  placement = "bottom-right",
  offset = 16,
  presets = [1, 2, 4, 8, 16],
  maxFactor = 16,
  defaultFactor = 1,
  scaleTimers = true,
  persist = true,
  defaultOpen = false
}) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(defaultOpen);
  const [snap, setSnap] = useState(() => motionSlowmo.get());
  const [timers, setTimers] = useState(scaleTimers);
  useEffect(() => motionSlowmo.subscribe(setSnap), []);
  useEffect(() => {
    setMounted(true);
    let initial = { factor: defaultFactor, paused: false };
    if (persist) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) initial = { ...initial, ...JSON.parse(raw) };
      } catch {
      }
    }
    motionSlowmo.set(initial);
    if ((initial.factor ?? 1) > 1 || initial.paused) setOpen(true);
  }, []);
  useEffect(() => {
    motionSlowmo.configure({ scaleTimers: timers });
  }, [timers]);
  useEffect(() => {
    if (!persist) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ factor: snap.factor, paused: snap.paused }));
    } catch {
    }
  }, [snap.factor, snap.paused, persist]);
  if (!mounted) return null;
  const active2 = snap.factor > 1 || snap.paused;
  const rootClass = ["mdt", `mdt--${placement}`, active2 ? "mdt--active" : "", snap.paused ? "mdt--paused" : ""].filter(Boolean).join(" ");
  const setFactor = (factor) => motionSlowmo.set({ factor, paused: false });
  const fill = `${(Math.min(snap.factor, maxFactor) - 1) / Math.max(1, maxFactor - 1) * 100}%`;
  const pillBadge = snap.factor === 1 ? "1\xD7" : `${fmt(snap.factor)}\xD7`;
  return createPortal(
    /* @__PURE__ */ jsx("div", { className: rootClass, style: { "--mdt-offset": `${offset}px` }, children: /* @__PURE__ */ jsxs("div", { className: "mdt__panel" + (open ? " is-open" : ""), role: "group", "aria-label": "Motion devtools", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          className: "mdt__head",
          onClick: () => setOpen((o) => !o),
          "aria-expanded": open,
          title: "Motion devtools",
          "aria-label": open ? "Collapse motion devtools" : "Expand motion devtools",
          children: [
            /* @__PURE__ */ jsx(GaugeGlyph, {}),
            /* @__PURE__ */ jsx("span", { className: "mdt__spacer" }),
            /* @__PURE__ */ jsx("span", { className: "mdt__badge", children: pillBadge }),
            /* @__PURE__ */ jsx(
              "svg",
              {
                className: "mdt__chevron" + (open ? " mdt__chevron--open" : ""),
                width: "12",
                height: "12",
                viewBox: "0 0 12 12",
                "aria-hidden": "true",
                children: /* @__PURE__ */ jsx("path", { d: "M2.5 4.5 6 8l3.5-3.5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx(Collapse, { open, fade: true, children: /* @__PURE__ */ jsxs("div", { className: "mdt__body", children: [
        /* @__PURE__ */ jsx("span", { className: "mdt__title", children: "Motion" }),
        /* @__PURE__ */ jsxs("div", { className: "mdt__readout", children: [
          /* @__PURE__ */ jsx("span", { className: "mdt__value", children: snap.paused ? "Paused" : snap.factor === 1 ? "Normal" : `${fmt(snap.factor)}\xD7` }),
          /* @__PURE__ */ jsx("span", { className: "mdt__unit", children: snap.paused ? "frozen" : snap.factor === 1 ? "real-time" : "slower" })
        ] }),
        /* @__PURE__ */ jsx(
          "input",
          {
            className: "mdt__slider",
            type: "range",
            min: 1,
            max: maxFactor,
            step: 0.5,
            value: Math.min(snap.factor, maxFactor),
            onChange: (e) => setFactor(Number(e.target.value)),
            style: { "--mdt-fill": fill },
            "aria-label": "Slow-down factor"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "mdt__chips", children: presets.map((p) => /* @__PURE__ */ jsxs(
          Button,
          {
            size: "sm",
            variant: !snap.paused && snap.factor === p ? "primary" : "secondary",
            onClick: () => setFactor(p),
            children: [
              p,
              "\xD7"
            ]
          },
          p
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "mdt__row", children: [
          /* @__PURE__ */ jsx(
            Button,
            {
              size: "sm",
              variant: snap.paused ? "primary" : "secondary",
              onClick: () => motionSlowmo.set({ paused: !snap.paused }),
              children: snap.paused ? "Resume" : "Freeze"
            }
          ),
          /* @__PURE__ */ jsx(Button, { size: "sm", variant: "ghost", disabled: !active2, onClick: () => motionSlowmo.reset(), children: "Reset" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mdt__opt", children: [
          /* @__PURE__ */ jsx(Checkbox, { size: "sm", checked: timers, onChange: (e) => setTimers(e.target.checked), label: "Scale timers" }),
          /* @__PURE__ */ jsx("p", { className: "mdt__hint", children: "Slows CSS, Motion & WAAPI together. Timer scaling keeps duration-based cleanups from cutting animations short." })
        ] })
      ] }) })
    ] }) }),
    document.body
  );
}
var MotionDevtools_default = MotionDevtools;

export { MotionDevtools, MotionDevtools_default as default, motionSlowmo };
//# sourceMappingURL=motion-devtools.js.map
//# sourceMappingURL=motion-devtools.js.map