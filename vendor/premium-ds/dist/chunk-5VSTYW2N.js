'use client';import './checkbox.css';
import { useRef, useEffect, Fragment } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

// src/components/primitives/checkbox/check-glyph.tsx
function CheckGlyph({ indeterminate = false, ...inputProps }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate, inputProps.checked]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("input", { ref, type: "checkbox", className: "cbx__input", ...inputProps }),
    /* @__PURE__ */ jsxs("span", { className: "cbx__box", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("svg", { className: "cbx__mark", viewBox: "0 0 16 16", fill: "none", children: /* @__PURE__ */ jsx("path", { className: "cbx__tick", d: "M3.5 8.5 L6.75 11.5 L12.5 4.75" }) }),
      /* @__PURE__ */ jsx("span", { className: "cbx__dash" })
    ] })
  ] });
}

export { CheckGlyph };
//# sourceMappingURL=chunk-5VSTYW2N.js.map
//# sourceMappingURL=chunk-5VSTYW2N.js.map