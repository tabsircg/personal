'use client';import { useScrollEdges } from './chunk-B2N7XDOQ.js';
import { ModalShell } from './chunk-HI3PZEPV.js';
import './chunk-CBRKEM7P.js';
import { ovCloneTrigger, OverlayPortal } from './chunk-DQZGGZYS.js';
import { resolveMotionTiming } from './chunk-764AOT7U.js';
import { IconSlot } from './chunk-IWAAXF3R.js';
import './chunk-B2HIF5MS.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './dialog.css';
import { useId, useRef, Fragment } from 'react';
import { AnimatePresence } from 'motion/react';
import { jsxs, jsx } from 'react/jsx-runtime';

var DIALOG_TIMING = {
  open: { duration: "slow", ease: "entrance" },
  close: { duration: "base", ease: "standard" }
};
function DialogSurface({
  baseId,
  size,
  tone,
  icon,
  title,
  description,
  dismissible,
  footerContent,
  onRequestClose,
  htmlProps,
  children
}) {
  const bodyRef = useRef(null);
  const titleId = baseId + "-title";
  const descId = baseId + "-desc";
  useScrollEdges(bodyRef, (edges, el) => {
    el.toggleAttribute("data-scroll-top", edges.top);
    el.toggleAttribute("data-scroll-bottom", edges.bottom);
  });
  return /* @__PURE__ */ jsxs(
    "section",
    {
      ...htmlProps,
      className: htmlProps?.className ? "dialog " + htmlProps.className : "dialog",
      role: "dialog",
      "aria-modal": "true",
      "data-size": size === "md" ? void 0 : size,
      "data-tone": tone === "default" ? void 0 : tone,
      "aria-labelledby": title ? titleId : void 0,
      "aria-describedby": description ? descId : void 0,
      children: [
        /* @__PURE__ */ jsxs("header", { className: "dialog__header", children: [
          icon && /* @__PURE__ */ jsx("span", { className: "dialog__icon", children: /* @__PURE__ */ jsx(IconSlot, { size: "md", children: icon }) }),
          /* @__PURE__ */ jsxs("div", { className: "dialog__heading", children: [
            title && /* @__PURE__ */ jsx("h2", { className: "dialog__title", id: titleId, children: title }),
            description && /* @__PURE__ */ jsx("p", { className: "dialog__desc", id: descId, children: description })
          ] }),
          dismissible && /* @__PURE__ */ jsx("button", { type: "button", className: "dialog__close", "aria-label": "Close dialog", onClick: onRequestClose, children: /* @__PURE__ */ jsx(Icon, { name: "x", size: "sm", weight: "bold" }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "dialog__body", ref: bodyRef, children }),
        footerContent && /* @__PURE__ */ jsx("footer", { className: "dialog__footer", children: footerContent })
      ]
    }
  );
}
function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger = null,
  title,
  description = null,
  size = "md",
  tone = "default",
  icon = null,
  dismissible = true,
  footer = null,
  children,
  id,
  htmlProps,
  animation
}) {
  const autoId = useId();
  const baseId = id || "dialog-" + autoId;
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const triggerRef = useRef(null);
  const close = () => setOpen(false);
  const timings = resolveMotionTiming(animation, DIALOG_TIMING);
  const dialogVariants = {
    closed: { opacity: 0, y: 6, scale: 0.98, transition: timings.close },
    open: { opacity: 1, y: 0, scale: 1, transition: timings.open }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    ovCloneTrigger(trigger, {
      open: isOpen,
      onPress: () => setOpen(true),
      panelId: baseId,
      haspopup: "dialog",
      triggerRef
    }),
    /* @__PURE__ */ jsx(OverlayPortal, { children: /* @__PURE__ */ jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsx(
      ModalShell,
      {
        layerClass: "overlay-layer--dialog",
        slotClass: "overlay-slot--dialog",
        slotVariants: dialogVariants,
        panelId: baseId,
        dismissible,
        requestClose: close,
        children: /* @__PURE__ */ jsx(
          DialogSurface,
          {
            baseId,
            size,
            tone,
            icon,
            title,
            description,
            dismissible,
            footerContent: typeof footer === "function" ? footer(close) : footer,
            onRequestClose: close,
            htmlProps,
            children
          }
        )
      }
    ) }) })
  ] });
}

export { Dialog };
//# sourceMappingURL=dialog.js.map
//# sourceMappingURL=dialog.js.map