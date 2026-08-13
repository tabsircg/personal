"use client";

import { mountSkillsCrates } from "@/toys/skills-crates";
import { useToy } from "@/toys/use-toy";

export function SkillsIsland() {
  useToy(mountSkillsCrates, {}, "skills");
  return null;
}
