'use client';import './avatar.css';
import { useState } from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

var _PALETTE_SLOTS = 6;
function _hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i) | 0;
  return Math.abs(h) % _PALETTE_SLOTS + 1;
}
function _initials(name, max) {
  if (!name) return "";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1 || max === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function _Silhouette() {
  return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "8.5", r: "3.8", fill: "currentColor" }),
    /* @__PURE__ */ jsx("path", { d: "M4 20.5C4 16.1 7.6 13 12 13s8 3.1 8 7.5", fill: "currentColor", opacity: "0.65" })
  ] });
}
function Avatar({
  src = null,
  name = null,
  icon = null,
  shape = "circle",
  size = "md",
  status = null,
  paletteIndex = null,
  className = "",
  style = {},
  htmlProps
}) {
  const [imgError, setImgError] = useState(false);
  const showImg = Boolean(src) && !imgError;
  const maxInits = size === "xs" ? 1 : 2;
  const inits = _initials(name, maxInits);
  const slot = paletteIndex ?? (name ? _hash(name) : null);
  const classes = [
    "avatar",
    size !== "md" ? `avatar--${size}` : "",
    shape === "square" ? "avatar--square" : "",
    className
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs(
    "span",
    {
      className: classes,
      role: name ? "img" : void 0,
      "aria-label": name || void 0,
      "data-palette": !showImg && slot != null ? slot : void 0,
      style,
      ...htmlProps,
      children: [
        /* @__PURE__ */ jsxs("span", { className: "avatar__face", children: [
          showImg && /* @__PURE__ */ jsx("img", { className: "avatar__img", src, alt: name || "", onError: () => setImgError(true), draggable: false }),
          !showImg && icon && /* @__PURE__ */ jsx("span", { className: "avatar__icon", "aria-hidden": "true", children: icon }),
          !showImg && !icon && inits && /* @__PURE__ */ jsx("span", { className: "avatar__initials", "aria-hidden": "true", children: inits }),
          !showImg && !icon && !inits && /* @__PURE__ */ jsx("span", { className: "avatar__icon", "aria-hidden": "true", children: /* @__PURE__ */ jsx(_Silhouette, {}) })
        ] }),
        status && /* @__PURE__ */ jsx("span", { className: `avatar__status avatar__status--${status}`, role: "img", "aria-label": status, title: status })
      ]
    }
  );
}

export { Avatar };
//# sourceMappingURL=avatar.js.map
//# sourceMappingURL=avatar.js.map