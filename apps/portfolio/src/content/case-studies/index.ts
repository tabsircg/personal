import { fbSdk } from "./fb-sdk";
import { postchart } from "./postchart";
import type { CaseStudy } from "./types";
import { zyncat } from "./zyncat";
import { zyncatUi } from "./zyncat-ui";
import { ztalk } from "./ztalk";

export const CASE_STUDIES: CaseStudy[] = [
  postchart,
  fbSdk,
  zyncat,
  zyncatUi,
  ztalk,
];

export const getCaseStudy = (slug: string) =>
  CASE_STUDIES.find((study) => study.slug === slug);

export type { CaseStudy } from "./types";
