'use client';import { UIMotion } from './chunk-B2HIF5MS.js';
import { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { jsx } from 'react/jsx-runtime';

var SM = UIMotion;
function useGlide(containerRef) {
  const [rect, setRect] = useState(null);
  const [active, setActive] = useState(false);
  const enter = useCallback(
    (el) => {
      const c = containerRef.current;
      if (!c || !el) return;
      const cb = c.getBoundingClientRect();
      const tb = el.getBoundingClientRect();
      const sx = c.offsetWidth ? cb.width / c.offsetWidth : 1;
      const sy = c.offsetHeight ? cb.height / c.offsetHeight : 1;
      setRect({
        x: (tb.left - cb.left) / sx + c.scrollLeft,
        y: (tb.top - cb.top) / sy + c.scrollTop,
        width: tb.width / sx,
        height: tb.height / sy
      });
      setActive(true);
    },
    [containerRef]
  );
  const leave = useCallback(() => setActive(false), []);
  return { rect, active, enter, leave };
}
function useLayoutSelfHeal() {
  const ref = useRef(null);
  const onLayoutAnimationComplete = useCallback(() => {
    if (ref.current) ref.current.style.removeProperty("transform");
  }, []);
  return { ref, onLayoutAnimationComplete };
}
function GlidePill({ className, rect, active, motionToken = "settle", htmlProps }) {
  const wasActive = useRef(false);
  useEffect(() => {
    wasActive.current = active;
  });
  const travel = wasActive.current && active ? SM.t[motionToken] : { duration: 0 };
  return /* @__PURE__ */ jsx(
    motion.span,
    {
      ...htmlProps,
      className: htmlProps?.className ? className + " " + htmlProps.className : className,
      "aria-hidden": "true",
      initial: false,
      animate: {
        x: rect ? rect.x : 0,
        y: rect ? rect.y : 0,
        width: rect ? rect.width : 0,
        height: rect ? rect.height : 0,
        opacity: active && rect ? 1 : 0
      },
      transition: {
        x: travel,
        y: travel,
        width: travel,
        height: travel,
        opacity: { duration: SM.dur.fast, ease: active ? SM.ease.standard : SM.ease.exit }
      }
    }
  );
}

export { GlidePill, useGlide, useLayoutSelfHeal };
//# sourceMappingURL=chunk-FMDDQ4BK.js.map
//# sourceMappingURL=chunk-FMDDQ4BK.js.map