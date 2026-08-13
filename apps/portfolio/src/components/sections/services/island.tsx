"use client";

import { mountServicesDial } from "@/toys/services-dial";
import { useToy } from "@/toys/use-toy";

export function ServicesIsland() {
  useToy(mountServicesDial, {}, "services");
  return null;
}
