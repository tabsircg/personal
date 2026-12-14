'use client';import { IconSlot } from './chunk-IWAAXF3R.js';
import { useControllable } from './chunk-6XDVQDAA.js';
import './tag.css';
import './collapse.css';
import { jsxs, jsx } from 'react/jsx-runtime';

function ToggleTagTick({ selected }) {
  return /* @__PURE__ */ jsx("span", { className: "tag__check collapse", "data-axis": "width", "data-open": selected ? "true" : "false", "aria-hidden": "true", children: /* @__PURE__ */ jsx("span", { className: "collapse__inner", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 12 12", fill: "none", children: /* @__PURE__ */ jsx(
    "path",
    {
      d: "M2.5 6.5 L5 9 L9.5 3.5",
      pathLength: "1",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }
  ) }) }) });
}
function ToggleTag({
  children,
  selected: selectedProp,
  defaultSelected = false,
  onChange,
  icon = null,
  count = null,
  size = "md",
  disabled = false,
  className = "",
  style,
  htmlProps
}) {
  const [selected, setSelected] = useControllable(selectedProp, defaultSelected, onChange);
  const toggle = () => setSelected(!selected);
  const classes = ["tag", "tag--toggle", size === "sm" ? "tag--sm" : "", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type: "button",
      className: classes,
      style,
      "aria-pressed": selected,
      disabled,
      onClick: toggle,
      ...htmlProps,
      children: [
        icon ? /* @__PURE__ */ jsx("span", { className: "tag__icon", children: /* @__PURE__ */ jsx(IconSlot, { size: "sm", children: icon }) }) : /* @__PURE__ */ jsx(ToggleTagTick, { selected }),
        /* @__PURE__ */ jsx("span", { className: "tag__label", children }),
        count != null && /* @__PURE__ */ jsx("span", { className: "tag__count", children: count })
      ]
    }
  );
}

export { ToggleTag };
//# sourceMappingURL=toggle-tag.js.map
//# sourceMappingURL=toggle-tag.js.map