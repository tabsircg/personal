'use client';import './icon.css';
import { jsx } from 'react/jsx-runtime';

// src/components/internal/icon/IconSlot.tsx
function IconSlot({ size = "md", children }) {
  if (!children) return null;
  return /* @__PURE__ */ jsx("span", { className: `icon-slot icon-slot--${size}`, children });
}

export { IconSlot };
//# sourceMappingURL=chunk-IWAAXF3R.js.map
//# sourceMappingURL=chunk-IWAAXF3R.js.map