// src/tokens/motion-tokens.ts
var DEFAULT_DUR = { fast: 0.14, base: 0.2, slow: 0.3, slower: 0.45, slowest: 0.9 };
var DEFAULT_EASE = {
  standard: [0.2, 0, 0, 1],
  entrance: [0.16, 1, 0.3, 1],
  exit: [0.4, 0, 1, 1],
  spring: [0.34, 1.4, 0.5, 1],
  glide: [0.55, 0, 0.15, 1]
};
function build(dur, ease) {
  const reduced = dur.base <= 5e-3;
  return {
    dur,
    ease,
    reduced,
    t: {
      enter: { duration: dur.base, ease: ease.entrance },
      exit: { duration: dur.fast, ease: ease.exit },
      layout: { duration: dur.slow, ease: ease.entrance },
      settle: reduced ? { duration: 0 } : { type: "spring", visualDuration: dur.fast, bounce: 0.25 }
    }
  };
}
function readFromDom() {
  const cs = getComputedStyle(document.documentElement);
  const seconds = (name, fallback) => {
    const v = cs.getPropertyValue(name).trim();
    const n = v.slice(-2) === "ms" ? parseFloat(v) / 1e3 : parseFloat(v);
    return isNaN(n) ? fallback : n;
  };
  const bezier = (name, fallback) => {
    const m = cs.getPropertyValue(name).match(/-?[\d.]+/g);
    return m && m.length === 4 ? m.map(Number) : fallback;
  };
  return build(
    {
      fast: seconds("--duration-fast", DEFAULT_DUR.fast),
      base: seconds("--duration-base", DEFAULT_DUR.base),
      slow: seconds("--duration-slow", DEFAULT_DUR.slow),
      slower: seconds("--duration-slower", DEFAULT_DUR.slower),
      slowest: seconds("--duration-slowest", DEFAULT_DUR.slowest)
    },
    {
      standard: bezier("--ease-standard", DEFAULT_EASE.standard),
      entrance: bezier("--ease-entrance", DEFAULT_EASE.entrance),
      exit: bezier("--ease-exit", DEFAULT_EASE.exit),
      spring: bezier("--ease-spring", DEFAULT_EASE.spring),
      glide: bezier("--ease-glide", DEFAULT_EASE.glide)
    }
  );
}
var UIMotion = typeof document !== "undefined" ? readFromDom() : build(DEFAULT_DUR, DEFAULT_EASE);
var motion_tokens_default = UIMotion;

export { UIMotion, motion_tokens_default };
//# sourceMappingURL=chunk-B2HIF5MS.js.map
//# sourceMappingURL=chunk-B2HIF5MS.js.map