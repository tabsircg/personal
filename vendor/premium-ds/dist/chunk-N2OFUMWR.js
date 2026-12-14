'use client';import { timingVars } from './chunk-BIWQXSKQ.js';
import './collapse.css';
import { jsx } from 'react/jsx-runtime';

function Collapse({
  open = false,
  axis = "height",
  fade = false,
  animation,
  className = "",
  innerClassName = "",
  style,
  children,
  As = "div",
  htmlProps
}) {
  const classes = ["collapse", fade ? "collapse--fade" : "", className].filter(Boolean).join(" ");
  const vars = timingVars("collapse", animation);
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: classes,
      "data-open": open ? "true" : "false",
      "data-axis": axis,
      style: vars || style ? { ...style, ...vars } : void 0,
      ...htmlProps,
      children: /* @__PURE__ */ jsx(As, { className: "collapse__inner " + innerClassName, style: vars, children })
    }
  );
}

export { Collapse };
//# sourceMappingURL=chunk-N2OFUMWR.js.map
//# sourceMappingURL=chunk-N2OFUMWR.js.map