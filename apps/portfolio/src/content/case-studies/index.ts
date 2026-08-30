import type { CaseStudy } from "./types";
import { postchart } from "./postchart";

export const CASE_STUDIES: CaseStudy[] = [postchart];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}

export type { CaseStudy } from "./types";
