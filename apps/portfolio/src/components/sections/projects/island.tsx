"use client";

import { useToy } from "@/toys/use-toy";

const loadProjectsDolly = () =>
  import("@/toys/projects-dolly").then((toy) => toy.mountProjectsDolly);

export function ProjectsIsland() {
  useToy(loadProjectsDolly, { snap: true, showDust: true }, "projects");
  return null;
}
