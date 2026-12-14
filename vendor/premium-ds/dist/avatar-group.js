'use client';import './avatar.css';
import { Children, isValidElement, cloneElement } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

function AvatarGroup({ children, max = 5, size = "md", className = "", style, htmlProps }) {
  const items = Children.toArray(children);
  const visible = max > 0 ? items.slice(0, max) : items;
  const overflow = items.length - visible.length;
  return /* @__PURE__ */ jsxs("span", { className: ["avatar-group", className].filter(Boolean).join(" "), style, ...htmlProps, children: [
    visible.map(
      (child, i) => isValidElement(child) ? cloneElement(child, { size, key: child.key ?? i }) : child
    ),
    overflow > 0 && /* @__PURE__ */ jsx("span", { className: `avatar avatar--${size} avatar--overflow`, role: "img", "aria-label": `${overflow} more`, children: /* @__PURE__ */ jsx("span", { className: "avatar__face", children: /* @__PURE__ */ jsxs("span", { className: "avatar__initials", children: [
      "+",
      overflow
    ] }) }) })
  ] });
}

export { AvatarGroup };
//# sourceMappingURL=avatar-group.js.map
//# sourceMappingURL=avatar-group.js.map