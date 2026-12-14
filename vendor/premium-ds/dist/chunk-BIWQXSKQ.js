// src/motion/timing.ts
function resolveDirection(timing, dir) {
  return typeof timing === "object" ? timing[dir] : timing;
}
function timingVars(prefix, animation) {
  if (animation === void 0) return void 0;
  if (animation === null) {
    return { [`--${prefix}-dur-open`]: "0ms", [`--${prefix}-dur-close`]: "0ms" };
  }
  const vars = {};
  for (const dir of ["open", "close"]) {
    const d = resolveDirection(animation.duration, dir);
    const e = resolveDirection(animation.ease, dir);
    if (d) vars[`--${prefix}-dur-${dir}`] = `var(--duration-${d})`;
    if (e) vars[`--${prefix}-ease-${dir}`] = `var(--ease-${e})`;
  }
  return Object.keys(vars).length ? vars : void 0;
}

export { resolveDirection, timingVars };
//# sourceMappingURL=chunk-BIWQXSKQ.js.map
//# sourceMappingURL=chunk-BIWQXSKQ.js.map