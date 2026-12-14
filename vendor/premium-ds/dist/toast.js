'use client';import { DEFAULT_TOASTER_CONFIG, UIToast } from './chunk-YQ7XRRX7.js';
export { toast } from './chunk-YQ7XRRX7.js';
import { tokenPx } from './chunk-DNLQEQRT.js';
import { fireGlint } from './chunk-MCXGCWQ3.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { Button } from './chunk-EAT7SVOQ.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './toast.css';
import { useEffect, useSyncExternalStore, useState, useRef, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, useMotionValue, motion, animate } from 'motion/react';
import { jsx, jsxs } from 'react/jsx-runtime';

var SM = UIMotion;
var store = UIToast;
var COLLAPSE_GRACE = 140;
var SWIPE_X = 64;
var SWIPE_V = 480;
var GAP = 0;
function stackGap() {
  if (!GAP) GAP = tokenPx("--space-3") || 12;
  return GAP;
}
var TONE_ICON = {
  success: "check-circle",
  error: "warning-circle",
  warning: "warning",
  info: "info"
};
function useToneGesture(tone, ref, x) {
  const prevTone = useRef(null);
  useEffect(() => {
    const prev = prevTone.current;
    prevTone.current = tone;
    if (tone === prev) return;
    if (tone === "success") return fireGlint(ref.current);
    if (tone === "error") {
      const fall = animate(x, [0, -7, 5, -2, 0], { duration: SM.dur.slow, ease: SM.ease.standard, delay: SM.dur.base });
      return () => fall.stop();
    }
  }, [tone]);
}
function ToastItem({
  t,
  depth,
  offset,
  hidden,
  behind,
  frameHeight,
  isTop,
  onHeight
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  useToneGesture(t.tone, ref, x);
  useLayoutEffect(() => {
    if (ref.current && ref.current.firstElementChild)
      onHeight(t.id, ref.current.firstElementChild.offsetHeight);
  });
  const swipe = (_e, info) => {
    if (info.offset.x > SWIPE_X || info.velocity.x > SWIPE_V) {
      animate(x, 420, { duration: SM.dur.fast, ease: SM.ease.exit }).then(() => store.dismiss(t.id));
    }
  };
  return /* @__PURE__ */ jsx(
    motion.li,
    {
      ref,
      className: "toast glass",
      "data-tone": t.tone,
      "data-behind": behind ? "" : void 0,
      role: t.tone === "error" ? "alert" : "status",
      "aria-atomic": "true",
      style: { x },
      initial: { opacity: 0, y: isTop ? -24 : 24, scale: 0.97 },
      animate: {
        opacity: hidden ? 0 : 1,
        y: isTop ? offset : -offset,
        scale: 1 - depth * 0.05,
        /* behind-cards adopt the front card's frame height (content faded) so a short card never drowns behind a tall one */
        height: frameHeight || "auto",
        pointerEvents: hidden ? "none" : "auto"
      },
      exit: { opacity: 0, scale: 0.96, transition: { duration: SM.dur.fast, ease: SM.ease.exit } },
      transition: { y: SM.t.settle, scale: SM.t.settle, height: SM.t.settle, opacity: SM.t.enter },
      drag: t.dismissible ? "x" : false,
      dragConstraints: { left: 0, right: 0 },
      dragElastic: { left: 0.04, right: 0.9 },
      dragMomentum: false,
      onDragEnd: swipe,
      onKeyDown: (e) => {
        if (e.key === "Escape" && t.dismissible) store.dismiss(t.id);
      },
      children: t.node ? /* @__PURE__ */ jsx("div", { className: "toast__custom", children: t.node }) : /* @__PURE__ */ jsx(ToastBody, { t })
    }
  );
}
function ToastBody({ t }) {
  return /* @__PURE__ */ jsxs("div", { className: "toast__inner", children: [
    (t.tone !== "default" || isFinite(t.duration)) && /* @__PURE__ */ jsxs("span", { className: "toast__icon", children: [
      t.tone !== "default" && /* keyed remount (not nested AnimatePresence): old glyph cuts, new springs in */
      /* @__PURE__ */ jsx(
        motion.span,
        {
          className: "toast__icon-glyph",
          initial: { scale: 0.5, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          transition: { scale: SM.t.settle, opacity: SM.t.enter },
          children: t.tone === "loading" ? /* @__PURE__ */ jsx("span", { className: "toast__spinner", "aria-hidden": "true" }) : /* @__PURE__ */ jsx(Icon, { name: TONE_ICON[t.tone], weight: "fill" })
        },
        t.tone
      ),
      isFinite(t.duration) && /* the ring - keyed to the timer so a restart re-fills it; pathLength=1 makes dashoffset a fraction */
      /* @__PURE__ */ jsxs("svg", { className: "toast__ring", viewBox: "0 0 36 36", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsx("circle", { className: "toast__ring-track", cx: "18", cy: "18", r: "16.5" }),
        /* @__PURE__ */ jsx(
          "circle",
          {
            className: "toast__ring-arc",
            cx: "18",
            cy: "18",
            r: "16.5",
            pathLength: 1,
            style: { animationDuration: t.duration + "ms" }
          }
        )
      ] }, "ring-" + t.timerKey)
    ] }),
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        className: "toast__text",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: SM.t.enter,
        children: [
          /* @__PURE__ */ jsx("p", { className: "toast__message", children: t.message }),
          t.description != null && /* @__PURE__ */ jsx("p", { className: "toast__desc", children: t.description })
        ]
      },
      String(t.message) + "-" + String(t.description)
    ),
    t.count > 1 && /* @__PURE__ */ jsxs(
      motion.span,
      {
        className: "toast__count",
        initial: { scale: 0.6 },
        animate: { scale: 1 },
        transition: SM.t.settle,
        children: [
          "\xD7",
          t.count
        ]
      },
      t.count
    ),
    t.action && /* @__PURE__ */ jsx(
      Button,
      {
        variant: "secondary",
        size: "sm",
        className: "toast__action",
        onClick: () => {
          if (t.action.onClick) t.action.onClick();
          store.dismiss(t.id);
        },
        children: t.action.label
      }
    ),
    t.dismissible && /* @__PURE__ */ jsx("button", { type: "button", className: "toast__close", "aria-label": "Dismiss", onClick: () => store.dismiss(t.id), children: /* @__PURE__ */ jsx(Icon, { name: "close", size: "sm" }) })
  ] });
}
function ToastHost({ config, htmlProps }) {
  const {
    toasts,
    paused,
    expanded: hoverExpanded
  } = useSyncExternalStore(
    store.subscribe,
    store.get,
    store.get
    // server snapshot - the host renders nothing until mounted anyway
  );
  const [heights, setHeights] = useState({});
  const [ready, setReady] = useState(false);
  const collapseTimer = useRef(0);
  const hovering = useRef(false);
  useEffect(() => setReady(true), []);
  const onHeight = (id, h) => setHeights((prev) => prev[id] === h ? prev : { ...prev, [id]: h });
  const onHold = () => {
    hovering.current = true;
    clearTimeout(collapseTimer.current);
    store.setExpanded(true);
    store.pause();
  };
  const onRelease = (graced) => {
    hovering.current = false;
    clearTimeout(collapseTimer.current);
    collapseTimer.current = setTimeout(
      () => {
        store.setExpanded(false);
        store.resume();
      },
      graced ? COLLAPSE_GRACE : 0
    );
  };
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) store.pause();
      else if (!hovering.current) store.resume();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  useEffect(() => {
    if (toasts.length === 0) {
      hovering.current = false;
      clearTimeout(collapseTimer.current);
      store.setExpanded(false);
      store.resume();
    }
  }, [toasts.length]);
  if (!ready) return null;
  const isTop = config.position.startsWith("top");
  const visible = config.visibleToasts;
  const rendered = visible * 2;
  const gap = config.gap || stackGap();
  const expanded = config.expand || hoverExpanded;
  const slice = toasts.slice(-rendered);
  const n = slice.length;
  const frontH = n ? heights[slice[n - 1].id] || 0 : 0;
  return createPortal(
    /* @__PURE__ */ jsx(
      "ol",
      {
        ...htmlProps,
        className: "toast-viewport" + (paused ? " is-paused" : "") + (htmlProps?.className ? " " + htmlProps.className : ""),
        "data-position": config.position,
        style: config.offset ? { ...htmlProps?.style, "--toast-offset": `${config.offset}px` } : htmlProps?.style,
        "aria-label": "Notifications",
        onPointerOver: (e) => {
          if (e.pointerType !== "touch") onHold();
        },
        onPointerOut: (e) => {
          if (!e.relatedTarget || !e.currentTarget.contains(e.relatedTarget)) onRelease(true);
        },
        onFocus: onHold,
        onBlur: (e) => {
          if (!e.relatedTarget || !e.currentTarget.contains(e.relatedTarget)) onRelease(false);
        },
        children: /* @__PURE__ */ jsx(AnimatePresence, { children: slice.map((t, i) => {
          const depth = n - 1 - i;
          let offset = depth * gap;
          if (expanded) {
            offset = 0;
            for (let j = i + 1; j < n; j++) offset += (heights[slice[j].id] || 0) + gap;
          }
          return /* @__PURE__ */ jsx(
            ToastItem,
            {
              t,
              depth: expanded ? 0 : depth,
              offset,
              hidden: !expanded && depth >= visible,
              behind: !expanded && depth > 0,
              frameHeight: !expanded && depth > 0 && frontH ? frontH : null,
              isTop,
              onHeight
            },
            t.id
          );
        }) })
      }
    ),
    document.body
  );
}
function stripUndefined(o) {
  const out = {};
  Object.keys(o).forEach((k) => {
    if (o[k] !== void 0) out[k] = o[k];
  });
  return out;
}
function Toaster({ htmlProps, ...props }) {
  const config = { ...DEFAULT_TOASTER_CONFIG, ...stripUndefined(props) };
  useEffect(() => {
    store.config = config;
    store.mounted = true;
    if (config.expand) store.setExpanded(true);
    return () => {
      store.mounted = false;
    };
  }, [config.position, config.duration, config.visibleToasts, config.gap, config.offset, config.expand]);
  return /* @__PURE__ */ jsx(ToastHost, { config, htmlProps });
}

export { Toaster };
//# sourceMappingURL=toast.js.map
//# sourceMappingURL=toast.js.map