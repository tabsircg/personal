"use client";

import { useToy } from "@/toys/use-toy";

const loadServicesDial = () =>
  import("@/toys/services-dial").then((toy) => toy.mountServicesDial);

export function ServicesIsland() {
  useToy(loadServicesDial, {}, "services");
  return null;
}
