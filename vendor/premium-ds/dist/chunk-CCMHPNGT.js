'use client';import './badge.css';
import { jsxs, jsx } from 'react/jsx-runtime';

// src/components/primitives/badge/Badge.tsx
function Badge({
  tone = "neutral",
  variant = "glass",
  size = "md",
  dot = false,
  live = false,
  pill = false,
  icon = null,
  className = "",
  style,
  children,
  htmlProps
}) {
  const isGlass = variant !== "outline";
  const classes = [
    isGlass ? "glass glass--interactive" : "",
    "badge",
    `badge--${tone}`,
    variant === "outline" ? "badge--outline" : "",
    size !== "md" ? `badge--${size}` : "",
    pill ? "badge--pill" : "",
    className
  ].filter(Boolean).join(" ");
  const showDot = (dot || live) && !icon;
  return /* @__PURE__ */ jsxs("span", { className: classes, style, ...htmlProps, children: [
    showDot ? /* @__PURE__ */ jsx("span", { className: `badge__dot${live ? " badge__dot--live" : ""}`, "aria-hidden": "true" }) : null,
    icon ? /* @__PURE__ */ jsx("span", { className: "badge__icon", "aria-hidden": "true", children: icon }) : null,
    /* @__PURE__ */ jsx("span", { className: "badge__label", children })
  ] });
}

export { Badge };
//# sourceMappingURL=chunk-CCMHPNGT.js.map
//# sourceMappingURL=chunk-CCMHPNGT.js.map