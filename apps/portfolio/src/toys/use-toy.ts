"use client";

import { useEffect, useRef } from "react";
import type { ToyMount } from "./types";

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
    return () => handle.destroy();
  }, [mount]);

  return rootRef;
}
