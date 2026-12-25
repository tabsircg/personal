import type { Page } from "@/document";
import { caseStudyPages } from "./case-study";
import { homePage } from "./home";
import { legalPages } from "./legal";
import { notFoundPage } from "./not-found";
import { phasePage } from "./phase";
import { servicePages } from "./service";
import { servicesPage } from "./services";

export const STATIC_PAGES: Page[] = [
  homePage,
  ...caseStudyPages,
  servicesPage,
  ...servicePages,
  phasePage,
  ...legalPages,
  notFoundPage,
];
