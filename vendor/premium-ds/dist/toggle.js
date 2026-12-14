'use client';import { useControllable } from './chunk-6XDVQDAA.js';
import './toggle.css';
import { useState } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

function Toggle({
  checked,
  defaultChecked = false,
  disabled = false,
  size = "md",
  label,
  description,
  className = "",
  style,
  onChange,
  htmlProps
}) {
  const [isOn, setOn] = useControllable(checked, !!defaultChecked);
  const classes = ["sw", size === "sm" ? "sw--sm" : "", disabled ? "sw--disabled" : "", className].filter(Boolean).join(" ");
  const [pressed, setPressed] = useState(false);
  function press(on) {
    return () => {
      if (!disabled) setPressed(on);
    };
  }
  function handleChange(e) {
    setOn(e.target.checked);
    if (onChange) onChange(e);
  }
  return /* @__PURE__ */ jsxs(
    "label",
    {
      className: classes,
      style,
      onPointerDown: press(true),
      onPointerUp: press(false),
      onPointerLeave: press(false),
      onPointerCancel: press(false),
      children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "checkbox",
            role: "switch",
            className: "sw__input",
            disabled,
            checked: isOn,
            onChange: handleChange,
            ...htmlProps,
            defaultChecked: void 0
          }
        ),
        /* @__PURE__ */ jsx(
          "span",
          {
            className: "sw__track",
            "data-on": isOn ? "true" : void 0,
            "data-pressed": pressed ? "true" : void 0,
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsx("span", { className: "sw__thumb" })
          }
        ),
        label || description ? /* @__PURE__ */ jsxs("span", { className: "sw__text", children: [
          label ? /* @__PURE__ */ jsx("span", { className: "sw__label", children: label }) : null,
          description ? /* @__PURE__ */ jsx("span", { className: "sw__desc", children: description }) : null
        ] }) : null
      ]
    }
  );
}

export { Toggle };
//# sourceMappingURL=toggle.js.map
//# sourceMappingURL=toggle.js.map