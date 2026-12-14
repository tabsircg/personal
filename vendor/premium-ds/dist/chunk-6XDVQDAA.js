'use client';import { useState, useCallback } from 'react';

// src/components/internal/hooks/use-controllable.ts
function useControllable(value, defaultValue, onChange) {
  const controlled = value !== void 0;
  const [inner, setInner] = useState(defaultValue);
  const val = controlled ? value : inner;
  const commit = useCallback(
    (next, meta) => {
      if (!controlled) setInner(next);
      if (onChange) onChange(next, meta);
    },
    [controlled, onChange]
  );
  return [val, commit];
}

export { useControllable };
//# sourceMappingURL=chunk-6XDVQDAA.js.map
//# sourceMappingURL=chunk-6XDVQDAA.js.map