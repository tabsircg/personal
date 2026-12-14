'use client';import { useRef, useCallback, useEffect } from 'react';

// src/components/internal/hooks/use-scroll-edges.ts
function useScrollEdges(ref, onChange, { content = false } = {}) {
  const cb = useRef(onChange);
  cb.current = onChange;
  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    cb.current(
      {
        top: el.scrollTop > 1,
        bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 1,
        left: el.scrollLeft > 1,
        right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1
      },
      el
    );
  }, [ref]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return void 0;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    if (content && el.firstElementChild) ro.observe(el.firstElementChild);
    return () => {
      el.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, [sync, content]);
  return sync;
}

export { useScrollEdges };
//# sourceMappingURL=chunk-B2N7XDOQ.js.map
//# sourceMappingURL=chunk-B2N7XDOQ.js.map