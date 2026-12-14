'use client';import { IconSlot } from './chunk-IWAAXF3R.js';
import { resolveFieldMessage, FieldLabel, FieldMessage } from './chunk-NW3OSHNZ.js';
import './chunk-N2OFUMWR.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import './input.css';
import { useRef } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

function TextField({
  label,
  helper,
  error,
  warning,
  success,
  leadingIcon,
  clearable,
  size,
  value,
  htmlProps,
  className,
  style,
  optional,
  ...rest
}) {
  const { state, msg, msgIcon } = resolveFieldMessage(error, warning, success, helper);
  const inputRef = useRef(null);
  const showClear = clearable && value;
  function clear() {
    const el = inputRef.current;
    if (!el) return;
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setValue.call(el, "");
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.focus();
  }
  const cls = [
    "fld",
    size === "sm" ? "fld--sm" : size === "lg" ? "fld--lg" : "",
    leadingIcon ? "fld--has-lead" : "",
    showClear ? "fld--has-action" : "",
    state,
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("div", { className: cls, style, children: [
    /* @__PURE__ */ jsx(FieldLabel, { id: rest.id, label, required: rest.required, optional }),
    /* @__PURE__ */ jsxs("div", { className: "fld__control", children: [
      leadingIcon && /* @__PURE__ */ jsx("span", { className: "fld__icon fld__icon--lead", children: /* @__PURE__ */ jsx(IconSlot, { size, children: leadingIcon }) }),
      /* @__PURE__ */ jsx(
        "input",
        {
          ref: inputRef,
          className: "fld__input",
          value,
          "aria-invalid": error ? true : void 0,
          ...rest,
          ...htmlProps
        }
      ),
      showClear && /* @__PURE__ */ jsx("button", { type: "button", className: "fld__action", "aria-label": "Clear", onClick: clear, children: /* @__PURE__ */ jsx(Icon, { name: "close", size }) })
    ] }),
    /* @__PURE__ */ jsx(FieldMessage, { message: msg, icon: msgIcon })
  ] });
}

export { TextField };
//# sourceMappingURL=text-field.js.map
//# sourceMappingURL=text-field.js.map