'use client';import { FieldLabel, FieldMessage } from './chunk-NW3OSHNZ.js';
import './chunk-N2OFUMWR.js';
import { Icon } from './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './input.css';
import { useState } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

function NumberField({
  id,
  label,
  helper,
  error,
  unit,
  min = 0,
  max = Infinity,
  step = 1,
  value,
  defaultValue = 0,
  onChange,
  size,
  className = "",
  style,
  htmlProps
}) {
  const controlled = value === void 0 ? void 0 : typeof value === "number" ? value : parseFloat(value) || 0;
  const [num, setNum] = useControllable(controlled, defaultValue, onChange);
  const [draft, setDraft] = useState(null);
  const v = draft !== null ? parseFloat(draft) || 0 : num;
  const snap = (n) => parseFloat(n.toFixed(10));
  const clamp = (n) => Math.min(max, Math.max(min, snap(n)));
  const commit = (n) => {
    setDraft(null);
    setNum(clamp(n));
  };
  const cls = [
    "fld",
    "numf",
    unit ? "numf--unit" : "",
    size === "sm" ? "fld--sm" : size === "lg" ? "fld--lg" : "",
    error ? "is-error" : "",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("div", { className: cls, style, children: [
    /* @__PURE__ */ jsx(FieldLabel, { id, label }),
    /* @__PURE__ */ jsxs("div", { className: "fld__control", children: [
      /* @__PURE__ */ jsx(
        "input",
        {
          id,
          className: "fld__input",
          type: "text",
          inputMode: "decimal",
          value: draft !== null ? draft : String(num),
          onChange: (e) => {
            const text = e.target.value.replace(/[^\d.-]/g, "");
            setDraft(text);
            setNum(clamp(parseFloat(text) || 0));
          },
          onBlur: () => commit(v),
          onKeyDown: (e) => {
            if (e.key === "ArrowUp") {
              e.preventDefault();
              commit(v + step);
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              commit(v - step);
            }
            if (e.key === "Enter") commit(v);
          },
          ...htmlProps
        }
      ),
      unit && /* @__PURE__ */ jsx("span", { className: "numf__unit", children: unit }),
      /* @__PURE__ */ jsxs("div", { className: "numf__steppers", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "numf__step",
            "aria-label": "Increase",
            disabled: v >= max,
            onClick: () => commit(v + step),
            children: /* @__PURE__ */ jsx(Icon, { name: "caret-up", size: "sm" })
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "numf__step",
            "aria-label": "Decrease",
            disabled: v <= min,
            onClick: () => commit(v - step),
            children: /* @__PURE__ */ jsx(Icon, { name: "caret-down", size: "sm" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx(FieldMessage, { message: error || helper, icon: error ? "warning-circle" : null })
  ] });
}

export { NumberField };
//# sourceMappingURL=number-field.js.map
//# sourceMappingURL=number-field.js.map