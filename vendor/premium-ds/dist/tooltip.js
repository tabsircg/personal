'use client';import { cloneTrigger } from './chunk-DQZGGZYS.js';
import { tokenPx } from './chunk-DNLQEQRT.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import './tooltip.css';
import { useRef, useId, useEffect, Fragment, Children, useSyncExternalStore, useState, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

var OPEN_DELAY = 350;
var CLOSE_GRACE = 140;
var WARM_WINDOW = 300;
var store = {
  active: null,
  closeTimer: 0,
  warmUntil: 0,
  listeners: /* @__PURE__ */ new Set(),
  get: () => store.active,
  subscribe(l) {
    store.listeners.add(l);
    return () => store.listeners.delete(l);
  },
  emit() {
    store.listeners.forEach((l) => l());
  },
  isWarm: () => store.active !== null || performance.now() < store.warmUntil,
  open(payload) {
    clearTimeout(store.closeTimer);
    store.active = payload;
    store.emit();
  },
  close(id, grace = CLOSE_GRACE) {
    clearTimeout(store.closeTimer);
    store.closeTimer = setTimeout(() => {
      if (store.active && store.active.id === id) store.closeNow();
    }, grace);
  },
  closeNow() {
    clearTimeout(store.closeTimer);
    if (!store.active) return;
    store.warmUntil = performance.now() + WARM_WINDOW;
    store.active = null;
    store.emit();
  }
};
var hostReg = {
  keys: [],
  listeners: /* @__PURE__ */ new Set(),
  subscribe(l) {
    hostReg.listeners.add(l);
    return () => hostReg.listeners.delete(l);
  },
  register(k) {
    hostReg.keys.push(k);
    hostReg.listeners.forEach((l) => l());
    return () => {
      const i = hostReg.keys.indexOf(k);
      if (i >= 0) hostReg.keys.splice(i, 1);
      hostReg.listeners.forEach((l) => l());
    };
  }
};
function useHostElection() {
  const keyRef = useRef(null);
  if (!keyRef.current) keyRef.current = /* @__PURE__ */ Symbol("tip-host");
  useEffect(() => hostReg.register(keyRef.current), []);
  return useSyncExternalStore(
    hostReg.subscribe,
    () => hostReg.keys[0] === keyRef.current,
    () => false
  );
}
var SM = UIMotion;
function targetBox(size, t, want) {
  const vw = window.innerWidth, vh = window.innerHeight, TIP_GAP = tokenPx("--space-2", 8) || 8, M = TIP_GAP;
  let p = want;
  if (p === "top" && t.top - size.h - TIP_GAP < M) p = "bottom";
  else if (p === "bottom" && t.bottom + size.h + TIP_GAP > vh - M) p = "top";
  else if (p === "left" && t.left - size.w - TIP_GAP < M) p = "right";
  else if (p === "right" && t.right + size.w + TIP_GAP > vw - M) p = "left";
  let x, y;
  if (p === "top") {
    x = t.left + t.width / 2 - size.w / 2;
    y = t.top - size.h - TIP_GAP;
  } else if (p === "bottom") {
    x = t.left + t.width / 2 - size.w / 2;
    y = t.bottom + TIP_GAP;
  } else if (p === "left") {
    x = t.left - size.w - TIP_GAP;
    y = t.top + t.height / 2 - size.h / 2;
  } else {
    x = t.right + TIP_GAP;
    y = t.top + t.height / 2 - size.h / 2;
  }
  return {
    x: Math.round(Math.min(Math.max(x, M), vw - size.w - M)),
    y: Math.round(Math.min(Math.max(y, M), vh - size.h - M)),
    w: size.w,
    h: size.h,
    placement: p
  };
}
var fromEdge = (p) => ({
  // enter/exit offset toward the trigger
  x: p === "left" ? 4 : p === "right" ? -4 : 0,
  y: p === "top" ? 4 : p === "bottom" ? -4 : 0
});
function Body({ a, width }) {
  return /* @__PURE__ */ jsx("span", { className: "tooltip__body", style: width ? { width } : void 0, children: a.shortcut ? /* @__PURE__ */ jsxs("span", { className: "tooltip__row", children: [
    /* @__PURE__ */ jsx("span", { children: a.content }),
    /* @__PURE__ */ jsx("kbd", { className: "tooltip__shortcut", children: a.shortcut })
  ] }) : a.content });
}
function TooltipHost() {
  const active = useSyncExternalStore(store.subscribe, store.get);
  const measureRef = useRef(null);
  const [box, setBox] = useState(null);
  useLayoutEffect(() => {
    if (!active) {
      setBox(null);
      return;
    }
    const r = measureRef.current.getBoundingClientRect();
    const b = measureRef.current.firstChild.getBoundingClientRect();
    setBox({
      ...targetBox({ w: Math.ceil(r.width), h: Math.ceil(r.height) }, active.rect(), active.placement),
      bodyW: Math.ceil(b.width)
    });
  }, [active]);
  useEffect(() => {
    if (!active) return void 0;
    const onKey = (e) => {
      if (e.key === "Escape") store.closeNow();
    };
    const onScroll = () => store.closeNow();
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [active]);
  const off = box ? fromEdge(box.placement) : { x: 0, y: 0 };
  return createPortal(
    /* @__PURE__ */ jsxs(Fragment, { children: [
      active && /* @__PURE__ */ jsx("div", { className: "tooltip tooltip--measure", ref: measureRef, "aria-hidden": "true", children: /* @__PURE__ */ jsx(Body, { a: active }) }),
      /* @__PURE__ */ jsx(AnimatePresence, { children: active && box && /* @__PURE__ */ jsx(
        motion.div,
        {
          className: "tooltip",
          id: "pds-tooltip",
          role: "tooltip",
          "data-placement": box.placement,
          initial: { x: box.x + off.x, y: box.y + off.y, width: box.w, height: box.h, opacity: 0, scale: 0.96 },
          animate: { x: box.x, y: box.y, width: box.w, height: box.h, opacity: 1, scale: 1 },
          exit: {
            x: box.x + off.x,
            y: box.y + off.y,
            opacity: 0,
            scale: 0.96,
            transition: { duration: SM.dur.fast, ease: SM.ease.exit }
          },
          transition: {
            x: SM.t.layout,
            y: SM.t.layout,
            width: SM.t.layout,
            height: SM.t.layout,
            opacity: SM.t.enter,
            scale: SM.t.enter
          },
          children: /* @__PURE__ */ jsx(motion.span, { initial: { opacity: 0 }, animate: { opacity: 1, transition: SM.t.enter }, children: /* @__PURE__ */ jsx(Body, { a: active, width: box.bodyW }) }, active.id)
        },
        "tip"
      ) })
    ] }),
    document.body
  );
}
function Tooltip({
  content,
  shortcut = null,
  placement = "top",
  disabled = false,
  openDelay = OPEN_DELAY,
  closeDelay = CLOSE_GRACE,
  asChild = false,
  id,
  children,
  htmlProps
}) {
  const triggerRef = useRef(null);
  const wrapRef = useRef(null);
  const openTimer = useRef(0);
  const myId = id || "tip-" + useId();
  const isHost = useHostElection();
  const anchorEl = () => asChild ? triggerRef.current : wrapRef.current?.firstElementChild ?? null;
  useEffect(
    () => () => {
      clearTimeout(openTimer.current);
      store.close(myId, 0);
    },
    []
  );
  function show(immediate) {
    if (disabled) return;
    clearTimeout(openTimer.current);
    const el = anchorEl();
    if (!el) return;
    el.setAttribute("aria-describedby", "pds-tooltip");
    const open = () => store.open({ id: myId, content, shortcut, placement, rect: () => anchorEl().getBoundingClientRect() });
    if (immediate || store.isWarm()) open();
    else openTimer.current = setTimeout(open, openDelay);
  }
  function hide() {
    clearTimeout(openTimer.current);
    const el = anchorEl();
    if (el) el.removeAttribute("aria-describedby");
    store.close(myId, closeDelay);
  }
  const onEnter = (e) => {
    if (e.pointerType !== "touch") show(false);
  };
  const onFocusIn = (e) => {
    if (e.target.matches(":focus-visible")) show(true);
  };
  if (!asChild) {
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        "span",
        {
          ...htmlProps,
          ref: wrapRef,
          className: htmlProps?.className ? "tooltip-anchor " + htmlProps.className : "tooltip-anchor",
          onPointerEnter: onEnter,
          onPointerLeave: hide,
          onPointerDown: hide,
          onFocus: onFocusIn,
          onBlur: hide,
          children
        }
      ),
      isHost && /* @__PURE__ */ jsx(TooltipHost, {})
    ] });
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    cloneTrigger(
      Children.only(children),
      { onPointerEnter: onEnter, onPointerLeave: hide, onPointerDown: hide, onFocus: onFocusIn, onBlur: hide },
      (node) => {
        triggerRef.current = node;
      }
    ),
    isHost && /* @__PURE__ */ jsx(TooltipHost, {})
  ] });
}

export { Tooltip };
//# sourceMappingURL=tooltip.js.map
//# sourceMappingURL=tooltip.js.map