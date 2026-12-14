'use client';import { ModalShell } from './chunk-HI3PZEPV.js';
import { ovCloneTrigger, OverlayPortal, ovResolveChildren } from './chunk-DQZGGZYS.js';
import { resolveMotionTiming } from './chunk-764AOT7U.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './sheet.css';
import { useRef, useId, Fragment, useEffect } from 'react';
import { AnimatePresence, useMotionValue, useDragControls, useTransform, animate } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

var SM = UIMotion;
var DISMISS_RATIO = 0.4;
var DISMISS_VELOCITY = 500;
var INTENT_PX = 4;
var STRETCH_MAX = 0.06;
function findScrollable(node, stop) {
  let el = node instanceof Element ? node : null;
  while (el && el !== stop) {
    const s = getComputedStyle(el);
    if (/(auto|scroll)/.test(s.overflowY + s.overflowX) && (el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth))
      return el;
    el = el.parentElement;
  }
  return null;
}
function useSheetDrag({
  side,
  slotRef,
  enabled,
  requestClose
}) {
  const axis = side === "bottom" ? "y" : "x";
  const travel = useMotionValue("100%");
  const stretch = useMotionValue(1);
  const controls = useDragControls();
  const savedUserSelect = useRef(null);
  function suspendSelection() {
    const sel = window.getSelection();
    if (sel) sel.removeAllRanges();
    savedUserSelect.current = document.body.style.userSelect;
    document.body.style.userSelect = "none";
  }
  function restoreSelection() {
    if (savedUserSelect.current === null) return;
    document.body.style.userSelect = savedUserSelect.current;
    savedUserSelect.current = null;
  }
  useEffect(() => restoreSelection, []);
  const progress = useTransform(travel, (v) => {
    if (typeof v === "string") return Math.min(Math.max(parseFloat(v) / 100 || 0, 0), 1);
    const el = slotRef.current;
    const size = el ? axis === "y" ? el.offsetHeight : el.offsetWidth : Infinity;
    return Math.min(Math.max(v / size, 0), 1);
  });
  const scrimOpacity = useTransform(progress, (p) => 1 - p);
  function onPointerDown(e) {
    if (e.button !== 0) return;
    const startX = e.clientX, startY = e.clientY;
    const scrollable = findScrollable(e.target, slotRef.current);
    const onMove = (ev) => {
      const dx = ev.clientX - startX, dy = ev.clientY - startY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < INTENT_PX) return;
      cleanup();
      const along = axis === "y" ? dy : dx;
      const cross = axis === "y" ? dx : dy;
      if (Math.abs(along) <= Math.abs(cross)) return;
      if (scrollable) {
        if (along < 0) return;
        if (axis === "y" ? scrollable.scrollTop > 0 : scrollable.scrollLeft > 0) return;
      }
      suspendSelection();
      window.addEventListener("pointerup", restoreSelection, { once: true });
      window.addEventListener("pointercancel", restoreSelection, { once: true });
      controls.start(ev);
    };
    const cleanup = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", cleanup);
      window.removeEventListener("pointercancel", cleanup);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", cleanup);
    window.addEventListener("pointercancel", cleanup);
  }
  function onDrag(_ev, info) {
    const el = slotRef.current;
    if (!el) return;
    const size = axis === "y" ? el.offsetHeight : el.offsetWidth;
    const o = info.offset[axis];
    stretch.set(o < 0 ? 1 + Math.min(-o / size, 1) * STRETCH_MAX : 1);
  }
  function onDragEnd(_ev, info) {
    restoreSelection();
    animate(stretch, 1, SM.t.settle);
    const el = slotRef.current;
    if (!el) return;
    const size = axis === "y" ? el.offsetHeight : el.offsetWidth;
    if (info.offset[axis] > size * DISMISS_RATIO || info.velocity[axis] > DISMISS_VELOCITY) requestClose();
  }
  const stretchStyle = axis === "y" ? { scaleY: stretch, originY: 1 } : { scaleX: stretch, originX: 1 };
  const slotProps = enabled ? {
    drag: axis,
    dragControls: controls,
    dragListener: false,
    dragMomentum: false,
    dragConstraints: { top: 0, bottom: 0, left: 0, right: 0 },
    /* away from the edge: hard clamp (stretch covers it); toward: free */
    dragElastic: axis === "y" ? { top: 0, bottom: 1 } : { left: 0, right: 1 },
    onPointerDown,
    onDrag,
    onDragEnd,
    style: { [axis]: travel, ...stretchStyle }
  } : { style: { [axis]: travel } };
  return { slotProps, scrimOpacity };
}
var SHEET_TIMING = {
  open: { duration: "slow", ease: "entrance" },
  close: { duration: "base", ease: "exit" }
};
function sheetVariants(side, timings) {
  const axis = side === "bottom" ? "y" : "x";
  return { closed: { [axis]: "100%", transition: timings.close }, open: { [axis]: 0, transition: timings.open } };
}
function SheetShell({
  side,
  panelId,
  dismissible,
  asChild,
  requestClose,
  htmlProps,
  animation,
  children
}) {
  const slotRef = useRef(null);
  const { slotProps, scrimOpacity } = useSheetDrag({ side, slotRef, enabled: dismissible, requestClose });
  return /* @__PURE__ */ jsx(
    ModalShell,
    {
      layerClass: "overlay-layer--sheet-" + side,
      slotClass: "overlay-slot--sheet-" + side,
      slotVariants: sheetVariants(side, resolveMotionTiming(animation, SHEET_TIMING)),
      panelId,
      dismissible,
      requestClose,
      asChild,
      slotRef,
      slotProps: { ...htmlProps, ...slotProps },
      scrimOpacity,
      children
    }
  );
}
function Sheet({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  trigger = null,
  side = "right",
  dismissible = true,
  asChild = false,
  id,
  htmlProps,
  animation,
  children
}) {
  const [open, setOpen] = useControllable(controlledOpen, defaultOpen, onOpenChange);
  const triggerRef = useRef(null);
  const autoId = useId();
  const panelId = id || "sheet-" + autoId;
  const close = () => setOpen(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    ovCloneTrigger(trigger, { open, onPress: () => setOpen(true), panelId, haspopup: "dialog", triggerRef }),
    /* @__PURE__ */ jsx(OverlayPortal, { children: /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(
      SheetShell,
      {
        side,
        panelId,
        dismissible,
        asChild,
        requestClose: close,
        htmlProps,
        animation,
        children: ovResolveChildren(children, close)
      }
    ) }) })
  ] });
}

export { Sheet };
//# sourceMappingURL=chunk-N6FBCKZV.js.map
//# sourceMappingURL=chunk-N6FBCKZV.js.map