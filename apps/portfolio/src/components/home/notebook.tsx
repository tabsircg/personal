import type { Child } from "hono/jsx";
import { CASE_STUDIES } from "@/content/case-studies";
import { Stub } from "./stub";

const PAGE_ORDER = [
  "/",
  ...CASE_STUDIES.map((study) => `/projects/${study.slug}`),
  "/blog",
];

interface NotebookProps {
  path: string;
  children?: Child;
}

export function Notebook({ path, children }: NotebookProps) {
  return (
    <div className="home" data-order={PAGE_ORDER.join(" ")}>
      <Stub path={path} />
      <div className="home__page">{children}</div>
    </div>
  );
}
