"use client";

import { useEffect, useRef } from "react";
import type { ToyMount } from "./types";

const WARMUP_MARGIN = "300px";

export function useToy<P>(mount: ToyMount<P>, props: P, targetId: string) {
  const propsRef = useRef(props);
  propsRef.current = props;

  useEffect(() => {
    const root = document.getElementById(targetId);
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
  }, [mount, targetId]);
}
