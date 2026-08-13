"use client";

import { mountHeroParticles } from "@/toys/hero-particles";
import { useToy } from "@/toys/use-toy";

export function HeroIsland() {
  useToy(mountHeroParticles, {}, "hero");
  return null;
}
