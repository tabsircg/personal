"use client";

import { useEffect, useRef } from "react";
import type { ToyMount } from "./types";

const WARMUP_MARGIN = "300px";
const ARRIVAL_MARGIN = "0px 0px -35% 0px";

export function useToy<P>(mount: ToyMount<P>, props: P, targetId: string) {
  const propsRef = useRef(props);
  propsRef.current = props;

  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;

    const handle = mount(root, propsRef.current);

    const warmup = new IntersectionObserver(
      (entries) => {
        const onScreen = entries.some((entry) => entry.isIntersecting);
        if (onScreen) handle.resume?.();
        else handle.pause?.();
      },
      { rootMargin: WARMUP_MARGIN },
    );
    warmup.observe(root);

    const arrival = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        arrival.disconnect();
        root.dataset.arrived = "true";
        handle.play?.();
      },
      { rootMargin: ARRIVAL_MARGIN },
    );
    arrival.observe(root);

    return () => {
      warmup.disconnect();
      arrival.disconnect();
      handle.destroy();
    };
  }, [mount, targetId]);
}
