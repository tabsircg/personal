'use client';import './button.css';
import { jsxs, jsx } from 'react/jsx-runtime';

// src/components/primitives/button/Button.tsx
function Button({
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  loading = false,
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  className = "",
  style,
  children,
  onClick,
  ref,
  onPointerDown,
  htmlProps
}) {
  const classes = [
    "btn",
    variant !== "unstyled" ? `btn--${variant}` : "",
    size !== "md" ? `btn--${size}` : "",
    fullWidth ? "btn--block" : "",
    loading ? "is-loading" : "",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type,
      ref,
      className: classes,
      style,
      disabled: disabled || loading,
      "aria-busy": loading || void 0,
      onClick,
      onPointerDown,
      ...htmlProps,
      children: [
        iconLeft ? /* @__PURE__ */ jsx("span", { className: "btn__icon", "aria-hidden": "true", children: iconLeft }) : null,
        /* @__PURE__ */ jsx("span", { className: "btn__label", children }),
        iconRight ? /* @__PURE__ */ jsx("span", { className: "btn__icon", "aria-hidden": "true", children: iconRight }) : null,
        loading ? /* @__PURE__ */ jsx("span", { className: "btn__spinner", "aria-hidden": "true" }) : null
      ]
    }
  );
}

export { Button };
//# sourceMappingURL=chunk-EAT7SVOQ.js.map
//# sourceMappingURL=chunk-EAT7SVOQ.js.map