'use client';import { TimeSegments } from './chunk-WR4K7QFJ.js';
import { FieldShell } from './chunk-VVRVC5MQ.js';
import './chunk-NW3OSHNZ.js';
import './chunk-N2OFUMWR.js';
import './chunk-TNMQDZEY.js';
import './chunk-BIWQXSKQ.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './date-picker.css';
import { jsx } from 'react/jsx-runtime';

function TimeField({
  value,
  // controlled: 'HH:mm' | null
  defaultValue = null,
  onChange,
  label,
  format = "24h",
  minuteStep = 5,
  min,
  max,
  required = false,
  invalid = false,
  message,
  disabled = false,
  className = "",
  htmlProps
}) {
  const [val, commit] = useControllable(value, defaultValue, onChange);
  function onBoxPointerDown(e) {
    if (disabled || e.target.closest(".tsg__seg")) return;
    e.preventDefault();
    const seg = e.currentTarget.querySelector(".tsg__seg");
    if (seg) seg.focus();
  }
  return /* @__PURE__ */ jsx(
    FieldShell,
    {
      variant: "tfd",
      label,
      required,
      invalid,
      message,
      icon: "clock",
      className,
      htmlProps,
      children: /* @__PURE__ */ jsx("div", { className: "fld__input tfd__box" + (disabled ? " is-disabled" : ""), onPointerDown: onBoxPointerDown, children: /* @__PURE__ */ jsx(
        TimeSegments,
        {
          value: val,
          onCommit: commit,
          format,
          minuteStep,
          min,
          max,
          disabled,
          ariaLabel: label || "Time"
        }
      ) })
    }
  );
}

export { TimeField };
//# sourceMappingURL=time-field.js.map
//# sourceMappingURL=time-field.js.map