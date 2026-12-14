'use client';import { CheckGlyph } from './chunk-5VSTYW2N.js';
import './checkbox.css';
import { jsxs, jsx } from 'react/jsx-runtime';

function Checkbox({
  checked,
  defaultChecked,
  indeterminate = false,
  invalid = false,
  disabled = false,
  size = "md",
  label,
  description,
  className = "",
  style,
  onChange,
  htmlProps
}) {
  const classes = [
    "cbx",
    size === "sm" ? "cbx--sm" : "",
    invalid ? "cbx--invalid" : "",
    disabled ? "cbx--disabled" : "",
    className
  ].filter(Boolean).join(" ");
  const controlled = checked !== void 0;
  const checkedProps = controlled ? { checked } : { defaultChecked };
  return /* @__PURE__ */ jsxs("label", { className: classes, style, children: [
    /* @__PURE__ */ jsx(
      CheckGlyph,
      {
        indeterminate,
        disabled,
        "aria-invalid": invalid || void 0,
        onChange,
        ...checkedProps,
        ...htmlProps
      }
    ),
    label || description ? /* @__PURE__ */ jsxs("span", { className: "cbx__text", children: [
      label ? /* @__PURE__ */ jsx("span", { className: "cbx__label", children: label }) : null,
      description ? /* @__PURE__ */ jsx("span", { className: "cbx__desc", children: description }) : null
    ] }) : null
  ] });
}

export { Checkbox };
//# sourceMappingURL=chunk-3E7TQUFE.js.map
//# sourceMappingURL=chunk-3E7TQUFE.js.map