'use client';import { resolveMotionTiming } from './chunk-764AOT7U.js';
import { IconSlot } from './chunk-IWAAXF3R.js';
import './chunk-B2HIF5MS.js';
import { Button } from './chunk-EAT7SVOQ.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './alert.css';
import { AnimatePresence, motion } from 'motion/react';
import { jsx, jsxs } from 'react/jsx-runtime';

var ALERT_HEIGHT_TIMING = {
  open: { duration: "slow", ease: "entrance" },
  close: { duration: "slow", ease: "entrance" }
};
var ALERT_OPACITY_TIMING = {
  open: { duration: "base", ease: "entrance" },
  close: { duration: "fast", ease: "exit" }
};
var TONE_GLYPH = {
  info: "info",
  success: "check-circle",
  warning: "warning",
  danger: "warning-circle"
};
var TONE_ROLE = { info: "status", success: "status", warning: "alert", danger: "alert" };
function Alert({
  tone = "info",
  title,
  children = null,
  action = null,
  dismissible = false,
  onDismiss,
  open,
  banner = false,
  icon,
  className = "",
  style,
  htmlProps,
  animation
}) {
  const [isOpen, setOpen] = useControllable(open, true, onDismiss);
  const dismiss = () => setOpen(false);
  const h = resolveMotionTiming(animation, ALERT_HEIGHT_TIMING);
  const o = resolveMotionTiming(animation, ALERT_OPACITY_TIMING);
  const classes = ["alert", banner ? "alert--banner" : "", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx(AnimatePresence, { initial: false, children: isOpen && /* @__PURE__ */ jsx(
    motion.div,
    {
      className: "alert-shell",
      initial: { height: 0, opacity: 0 },
      animate: { height: "auto", opacity: 1 },
      exit: { height: 0, opacity: 0, transition: { height: h.close, opacity: o.close } },
      transition: { height: h.open, opacity: o.open },
      children: /* @__PURE__ */ jsxs("div", { className: classes, style, "data-tone": tone, role: TONE_ROLE[tone] || "status", ...htmlProps, children: [
        icon === null ? null : /* @__PURE__ */ jsx("span", { className: "alert__icon", "aria-hidden": "true", children: icon !== void 0 ? /* @__PURE__ */ jsx(IconSlot, { size: "md", children: icon }) : /* @__PURE__ */ jsx(Icon, { name: TONE_GLYPH[tone] || "info", size: "md" }) }),
        /* @__PURE__ */ jsxs("div", { className: "alert__body", children: [
          /* @__PURE__ */ jsx("p", { className: "alert__title", children: title }),
          children != null && /* @__PURE__ */ jsx("p", { className: "alert__desc", children })
        ] }),
        action && /* @__PURE__ */ jsx(Button, { variant: "unstyled", size: "sm", className: "alert__action", onClick: action.onClick, children: action.label }),
        dismissible && /* @__PURE__ */ jsx("button", { type: "button", className: "alert__close", "aria-label": "Dismiss", onClick: dismiss, children: /* @__PURE__ */ jsx(Icon, { name: "close", size: "sm" }) })
      ] })
    },
    "alert-shell"
  ) });
}

export { Alert };
//# sourceMappingURL=alert.js.map
//# sourceMappingURL=alert.js.map