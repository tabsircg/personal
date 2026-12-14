'use client';import { Collapse } from './chunk-N2OFUMWR.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './input.css';
import { jsxs, jsx } from 'react/jsx-runtime';

function FieldLabel({ id, label, required, optional }) {
  if (!label) return null;
  return /* @__PURE__ */ jsxs("label", { className: "fld__label", htmlFor: id, children: [
    label,
    required && /* @__PURE__ */ jsx("span", { className: "fld__req", "aria-hidden": "true", children: "*" }),
    optional && /* @__PURE__ */ jsx("span", { className: "fld__optional", children: "(optional)" })
  ] });
}
function FieldMessage({ message, icon }) {
  return /* @__PURE__ */ jsx(Collapse, { open: !!message, className: "fld__msg-wrap", children: /* @__PURE__ */ jsxs("div", { className: "fld__msg", children: [
    icon && /* @__PURE__ */ jsx(Icon, { name: icon, size: "sm", weight: "fill" }),
    message
  ] }) });
}
function resolveFieldMessage(error, warning, success, helper) {
  return {
    state: error ? "is-error" : warning ? "is-warning" : success ? "is-success" : "",
    msg: error || warning || success || helper,
    msgIcon: error ? "warning-circle" : warning ? "warning" : success ? "check-circle" : null
  };
}

export { FieldLabel, FieldMessage, resolveFieldMessage };
//# sourceMappingURL=chunk-NW3OSHNZ.js.map
//# sourceMappingURL=chunk-NW3OSHNZ.js.map