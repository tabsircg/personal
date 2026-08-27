"use client";

import { useEffect, useRef } from "react";
import type { ToyHandle, ToyMount } from "./types";

const WARMUP_MARGIN = "300px";
const ARRIVAL_MARGIN = "0px 0px -35% 0px";

export function useToy<P>(
  load: () => Promise<ToyMount<P>>,
  props: P,
  targetId: string,
) {
  const propsRef = useRef(props);
  propsRef.current = props;

  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;

    let gone = false;
    let handle: ToyHandle | null = null;

    const warmup = new IntersectionObserver(
      (entries) => {
        const onScreen = entries.some((entry) => entry.isIntersecting);
        if (onScreen) handle?.resume?.();
        else handle?.pause?.();
      },
      { rootMargin: WARMUP_MARGIN },
    );

    const arrival = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        arrival.disconnect();
        root.dataset.arrived = "true";
        handle?.play?.();
      },
      { rootMargin: ARRIVAL_MARGIN },
    );

    load().then((mount) => {
      if (gone) return;
      handle = mount(root, propsRef.current);
      warmup.observe(root);
      arrival.observe(root);
    });

    return () => {
      gone = true;
      warmup.disconnect();
      arrival.disconnect();
      handle?.destroy();
    };
  }, [load, targetId]);
}
