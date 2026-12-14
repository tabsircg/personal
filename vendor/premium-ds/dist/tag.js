'use client';import { resolveMotionTiming } from './chunk-764AOT7U.js';
import { IconSlot } from './chunk-IWAAXF3R.js';
import './chunk-B2HIF5MS.js';
import './chunk-BIWQXSKQ.js';
import './tag.css';
import { createContext, useContext, Fragment } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { jsx, jsxs } from 'react/jsx-runtime';

var TAG_TIMING = { open: { duration: "base", ease: "entrance" }, close: { duration: "fast", ease: "exit" } };
var TAG_LAYOUT_TIMING = {
  open: { duration: "slow", ease: "entrance" },
  close: { duration: "slow", ease: "entrance" }
};
var TagGroupContext = createContext({ grouped: false });
function TagRemoveGlyph() {
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M3 3 L9 9 M9 3 L3 9", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) });
}
function Tag({
  children,
  icon = null,
  onRemove = null,
  removeLabel,
  size = "md",
  disabled = false,
  className = "",
  style,
  htmlProps
}) {
  const { grouped, animation } = useContext(TagGroupContext);
  const classes = ["tag", size === "sm" ? "tag--sm" : "", className].filter(Boolean).join(" ");
  const xLabel = removeLabel || (typeof children === "string" ? "Remove " + children : "Remove");
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    icon && /* @__PURE__ */ jsx("span", { className: "tag__icon", children: /* @__PURE__ */ jsx(IconSlot, { size: "sm", children: icon }) }),
    /* @__PURE__ */ jsx("span", { className: "tag__label", children }),
    onRemove && /* @__PURE__ */ jsx("button", { type: "button", className: "tag__remove", "aria-label": xLabel, disabled, onClick: onRemove, children: /* @__PURE__ */ jsx(TagRemoveGlyph, {}) })
  ] });
  if (!grouped) {
    return /* @__PURE__ */ jsx("span", { className: classes, style, "data-disabled": disabled ? "true" : void 0, ...htmlProps, children: content });
  }
  const enterExit = resolveMotionTiming(animation, TAG_TIMING);
  const layout = resolveMotionTiming(animation, TAG_LAYOUT_TIMING).open;
  return /* @__PURE__ */ jsx(
    motion.span,
    {
      layout: true,
      className: classes,
      style,
      "data-disabled": disabled ? "true" : void 0,
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1, transition: enterExit.open },
      exit: { opacity: 0, scale: 0.9, transition: enterExit.close },
      transition: layout,
      ...htmlProps,
      children: content
    }
  );
}
function TagGroup({ label, className = "", style, children, htmlProps, animation }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: ["tag-group", className].filter(Boolean).join(" "),
      style,
      role: "group",
      "aria-label": label,
      ...htmlProps,
      children: /* @__PURE__ */ jsx(TagGroupContext.Provider, { value: { grouped: true, animation }, children: /* @__PURE__ */ jsx(AnimatePresence, { initial: false, children }) })
    }
  );
}

export { Tag, TagGroup };
//# sourceMappingURL=tag.js.map
//# sourceMappingURL=tag.js.map