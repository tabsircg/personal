'use client';import './odometer.css';
import { jsx } from 'react/jsx-runtime';

// src/components/primitives/badge/odometer.tsx
function Digit({ d }) {
  return /* @__PURE__ */ jsx("span", { className: "odo__col", "aria-hidden": "true", children: /* @__PURE__ */ jsx("span", { className: "odo__strip odo__strip--" + d, children: Array.from({ length: 10 }, (_, i) => /* @__PURE__ */ jsx("span", { children: i }, i)) }) });
}
function Odometer({ value }) {
  const str = String(value);
  return /* @__PURE__ */ jsx("span", { className: "odo", role: "text", "aria-label": str, children: str.split("").map(
    (ch, i) => /\d/.test(ch) ? /* @__PURE__ */ jsx(Digit, { d: Number(ch) }, i) : /* @__PURE__ */ jsx("span", { className: "odo__fixed", "aria-hidden": "true", children: ch }, i)
  ) });
}

export { Odometer };
//# sourceMappingURL=chunk-QNNLPA6N.js.map
//# sourceMappingURL=chunk-QNNLPA6N.js.map