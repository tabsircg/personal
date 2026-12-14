// src/components/internal/utils/token-px.ts
function tokenPx(token, fallback = 0) {
  if (typeof document === "undefined") return fallback;
  const root = document.documentElement;
  const v = getComputedStyle(root).getPropertyValue(token).trim();
  const n = parseFloat(v);
  if (Number.isNaN(n)) return fallback;
  return v.endsWith("rem") ? n * parseFloat(getComputedStyle(root).fontSize) : n;
}

export { tokenPx };
//# sourceMappingURL=chunk-DNLQEQRT.js.map
//# sourceMappingURL=chunk-DNLQEQRT.js.map