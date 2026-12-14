'use client';import { FieldLabel, FieldMessage } from './chunk-NW3OSHNZ.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './date-picker.css';
import { jsxs, jsx } from 'react/jsx-runtime';

function FieldShell({
  variant,
  label,
  required,
  invalid,
  message,
  icon,
  className,
  htmlProps,
  children
}) {
  const cls = ["fld", variant, "fld--has-lead", invalid ? "is-error" : "", className || ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("div", { ...htmlProps, className: cls, children: [
    /* @__PURE__ */ jsx(FieldLabel, { label, required }),
    /* @__PURE__ */ jsxs("div", { className: "fld__control", children: [
      children,
      /* @__PURE__ */ jsx("span", { className: "fld__icon fld__icon--lead", "aria-hidden": "true", children: /* @__PURE__ */ jsx(Icon, { name: icon, size: "md" }) })
    ] }),
    /* @__PURE__ */ jsx(FieldMessage, { message: message ? /* @__PURE__ */ jsx("span", { children: message }) : null })
  ] });
}
function FieldTrigger({
  display,
  placeholder,
  disabled,
  ...rest
}) {
  return /* @__PURE__ */ jsx("button", { type: "button", className: "fld__input dtf__trigger", disabled, ...rest, children: display ? /* @__PURE__ */ jsx("span", { className: "dtf__value", children: display }) : /* @__PURE__ */ jsx("span", { className: "dtf__placeholder", children: placeholder }) });
}

export { FieldShell, FieldTrigger };
//# sourceMappingURL=chunk-VVRVC5MQ.js.map
//# sourceMappingURL=chunk-VVRVC5MQ.js.map