"use client";

import { useEffect, useRef } from "react";
import type { ToyMount } from "./types";

const WARMUP_MARGIN = "300px";

export function useToy<P, E extends HTMLElement = HTMLElement>(
  mount: ToyMount<P>,
  props: P,
) {
  const rootRef = useRef<E>(null);
  const propsRef = useRef(props);
  propsRef.current = props;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const handle = mount(root, propsRef.current);

    const observer = new IntersectionObserver(
      (entries) => {
        const onScreen = entries.some((entry) => entry.isIntersecting);
        if (onScreen) handle.resume?.();
        else handle.pause?.();
      },
      { rootMargin: WARMUP_MARGIN },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      handle.destroy();
    };
  }, [mount]);

  return rootRef;
}
