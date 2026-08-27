"use client";

import { useToy } from "@/toys/use-toy";

const loadFooterBelt = () =>
  import("@/toys/footer-belt").then((toy) => toy.mountFooterBelt);

export function FooterIsland() {
  useToy(loadFooterBelt, {}, "footer");
  return null;
}
