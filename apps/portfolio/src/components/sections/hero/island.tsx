"use client";

import { useToy } from "@/toys/use-toy";

const loadHeroParticles = () =>
  import("@/toys/hero-particles").then((toy) => toy.mountHeroParticles);

export function HeroIsland() {
  useToy(loadHeroParticles, {}, "hero");
  return null;
}
