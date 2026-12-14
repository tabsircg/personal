import { UIMotion } from './chunk-B2HIF5MS.js';

// src/components/internal/glass/glint.ts
function fireGlint(el) {
  el.classList.remove("glass-glint");
  void el.offsetWidth;
  el.classList.add("glass-glint");
  const id = setTimeout(() => el.classList.remove("glass-glint"), UIMotion.dur.slow * 1e3 + 80);
  return () => clearTimeout(id);
}

export { fireGlint };
//# sourceMappingURL=chunk-MCXGCWQ3.js.map
//# sourceMappingURL=chunk-MCXGCWQ3.js.map