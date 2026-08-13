"use client";

import { mountProjectsDolly } from "@/toys/projects-dolly";
import { useToy } from "@/toys/use-toy";

export function ProjectsIsland() {
  useToy(mountProjectsDolly, { snap: true, showDust: true }, "projects");
  return null;
}
