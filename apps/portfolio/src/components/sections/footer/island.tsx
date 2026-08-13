"use client";

import { mountFooterBelt } from "@/toys/footer-belt";
import { useToy } from "@/toys/use-toy";

export function FooterIsland() {
  useToy(mountFooterBelt, {}, "footer");
  return null;
}
