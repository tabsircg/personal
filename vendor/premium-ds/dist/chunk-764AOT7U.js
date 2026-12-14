import { UIMotion } from './chunk-B2HIF5MS.js';
import { resolveDirection } from './chunk-BIWQXSKQ.js';

// src/motion/motion-timing.ts
function resolveMotionTiming(animation, defaults) {
  if (animation === null) return { open: { duration: 0 }, close: { duration: 0 } };
  const build = (dir) => {
    const durToken = animation && resolveDirection(animation.duration, dir) || defaults[dir].duration;
    const easeToken = animation && resolveDirection(animation.ease, dir) || defaults[dir].ease;
    return { duration: UIMotion.dur[durToken], ease: UIMotion.ease[easeToken] };
  };
  return { open: build("open"), close: build("close") };
}

export { resolveMotionTiming };
//# sourceMappingURL=chunk-764AOT7U.js.map
//# sourceMappingURL=chunk-764AOT7U.js.map