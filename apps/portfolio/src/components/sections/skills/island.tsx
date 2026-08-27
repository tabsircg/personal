"use client";

import { useToy } from "@/toys/use-toy";

const loadSkillsCrates = () =>
  import("@/toys/skills-crates").then((toy) => toy.mountSkillsCrates);

export function SkillsIsland() {
  useToy(loadSkillsCrates, {}, "skills");
  return null;
}
