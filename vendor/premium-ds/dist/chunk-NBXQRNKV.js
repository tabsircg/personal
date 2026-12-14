'use client';import { useReturnFocus, ovPanelElement } from './chunk-CBRKEM7P.js';
import { useAnchorPosition } from './chunk-O3ZRVU5H.js';
import { ovCloneTrigger, OverlayPortal, ovResolveChildren, useOverlayEntry, useOutsidePress } from './chunk-DQZGGZYS.js';
import { resolveMotionTiming } from './chunk-764AOT7U.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './popover.css';
import { useRef, useId, Fragment } from 'react';
import { AnimatePresence } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

var POPOVER_TIMING = {
  open: { duration: "base", ease: "entrance" },
  close: { duration: "fast", ease: "exit" }
};
function popoverVariants(animation) {
  const t = resolveMotionTiming(animation, POPOVER_TIMING);
  return {
    closed: { opacity: 0, scale: 0.96, transition: t.close },
    open: { opacity: 1, scale: 1, transition: t.open }
  };
}
function PopoverPanel({
  panelId,
  side,
  align,
  arrow,
  dismissible,
  asChild,
  requestClose,
  triggerRef,
  htmlProps,
  animation,
  children
}) {
  const panelRef = useRef(null);
  const entry = useOverlayEntry({ nodeRef: panelRef, dismissible, requestClose });
  useReturnFocus(panelRef);
  useAnchorPosition({ side, align, arrow, triggerRef, panelRef });
  useOutsidePress({ entry, refs: [triggerRef, panelRef], enabled: dismissible, onPress: requestClose });
  return ovPanelElement({
    asChild,
    children,
    prepend: arrow ? /* @__PURE__ */ jsx("span", { className: "overlay-popover__arrow", "aria-hidden": "true" }, "arrow") : null,
    nodeRef: panelRef,
    className: "overlay-popover",
    motionProps: {
      ...htmlProps,
      id: panelId,
      variants: popoverVariants(animation),
      initial: "closed",
      animate: "open",
      exit: "closed"
    }
  });
}
function Popover({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  trigger = null,
  side = "bottom",
  align = "start",
  arrow = false,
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
  const panelId = id || "popover-" + autoId;
  const close = () => setOpen(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    ovCloneTrigger(trigger, { open, onPress: () => setOpen(!open), panelId, haspopup: "true", triggerRef }),
    /* @__PURE__ */ jsx(OverlayPortal, { children: /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(
      PopoverPanel,
      {
        panelId,
        side,
        align,
        arrow,
        dismissible,
        asChild,
        requestClose: close,
        triggerRef,
        htmlProps,
        animation,
        children: ovResolveChildren(children, close)
      }
    ) }) })
  ] });
}

export { Popover };
//# sourceMappingURL=chunk-NBXQRNKV.js.map
//# sourceMappingURL=chunk-NBXQRNKV.js.map