'use client';import { Odometer } from './chunk-QNNLPA6N.js';
import { Badge } from './chunk-CCMHPNGT.js';
import { jsx } from 'react/jsx-runtime';

function CountBadge({ value, tone = "neutral", roll = false, ...rest }) {
  const str = String(value);
  return /* @__PURE__ */ jsx(Badge, { tone, ...rest, children: roll ? /* @__PURE__ */ jsx(Odometer, { value: str }) : str });
}

export { CountBadge };
//# sourceMappingURL=count-badge.js.map
//# sourceMappingURL=count-badge.js.map