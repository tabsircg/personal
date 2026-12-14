'use client';import { useReturnFocus, useFocusTrap, ovPanelElement } from './chunk-CBRKEM7P.js';
import { useOverlayEntry } from './chunk-DQZGGZYS.js';
import { UIMotion } from './chunk-B2HIF5MS.js';
import './overlay.css';
import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

var SM = UIMotion;
var ovLocks = 0;
var ovSavedOverflow = "";
var ovSavedPad = "";
function useScrollLock() {
  useEffect(() => {
    if (++ovLocks === 1) {
      const body = document.body;
      const gutter = window.innerWidth - document.documentElement.clientWidth;
      ovSavedOverflow = body.style.overflow;
      ovSavedPad = body.style.paddingRight;
      body.style.overflow = "hidden";
      if (gutter > 0) body.style.paddingRight = (parseFloat(getComputedStyle(body).paddingRight) || 0) + gutter + "px";
    }
    return () => {
      if (--ovLocks === 0) {
        document.body.style.overflow = ovSavedOverflow;
        document.body.style.paddingRight = ovSavedPad;
      }
    };
  }, []);
}
var ovInertCount = 0;
var ovInerted = /* @__PURE__ */ new Set();
function useInertOutside() {
  useEffect(() => {
    if (++ovInertCount === 1) {
      for (const el of Array.from(document.body.children)) {
        if (el.hasAttribute("data-overlay-root") || el.tagName === "SCRIPT" || el.tagName === "STYLE" || el.inert)
          continue;
        el.inert = true;
        ovInerted.add(el);
      }
    }
    return () => {
      if (--ovInertCount === 0) {
        ovInerted.forEach((el) => {
          el.inert = false;
        });
        ovInerted.clear();
      }
    };
  }, []);
}
var ovScrimVariants = {
  closed: { opacity: 0, transition: { duration: SM.dur.base, ease: SM.ease.standard } },
  open: { opacity: 1, transition: { duration: SM.dur.slow, ease: SM.ease.entrance } }
};
function OverlayScrim({
  dismissible,
  onPress,
  opacity = null
}) {
  const down = useRef(false);
  return /* @__PURE__ */ jsx(
    motion.div,
    {
      className: "overlay-scrim",
      "aria-hidden": "true",
      ...opacity ? { style: { opacity } } : { variants: ovScrimVariants },
      onPointerDown: (e) => {
        down.current = e.target === e.currentTarget;
      },
      onClick: (e) => {
        if (dismissible && down.current && e.target === e.currentTarget) onPress();
      }
    }
  );
}
function ModalShell({
  layerClass,
  slotClass,
  slotVariants,
  panelId,
  dismissible,
  requestClose,
  asChild = false,
  slotRef: externalSlotRef = null,
  slotProps = {},
  scrimOpacity = null,
  children
}) {
  const layerRef = useRef(null);
  const internalSlotRef = useRef(null);
  const slotRef = externalSlotRef || internalSlotRef;
  const entry = useOverlayEntry({ nodeRef: layerRef, dismissible, requestClose });
  useScrollLock();
  useInertOutside();
  useReturnFocus(layerRef);
  useFocusTrap({ panelRef: slotRef, entry });
  return /* @__PURE__ */ jsxs(motion.div, { ref: layerRef, className: "overlay-layer " + layerClass, initial: "closed", animate: "open", exit: "closed", children: [
    /* @__PURE__ */ jsx(OverlayScrim, { dismissible, onPress: requestClose, opacity: scrimOpacity }),
    ovPanelElement({
      asChild,
      children,
      nodeRef: slotRef,
      className: "overlay-slot " + slotClass,
      motionProps: { id: panelId, tabIndex: -1, variants: slotVariants, ...slotProps }
    })
  ] });
}

export { ModalShell };
//# sourceMappingURL=chunk-HI3PZEPV.js.map
//# sourceMappingURL=chunk-HI3PZEPV.js.map