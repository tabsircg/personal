import { Nunito, Nunito_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { PageTurn } from "@/components/home/page-turn";
import { PenMark } from "@/components/home/pen-mark";
import { Stub, type StubItem } from "@/components/home/stub";
import { CASE_STUDIES } from "@/content/case-studies";
import { PERSON_NAME } from "@/lib/identity";
import "./notebook.css";
import "./page-turn.css";

const titleFont = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--title-font",
});

const bodyFont = Nunito_Sans({ subsets: ["latin"], display: "swap" });

const PAGE_ORDER = [
  "/",
  ...CASE_STUDIES.map((study) => `/projects/${study.slug}`),
];

const STUB_ITEMS: StubItem[] = [
  { id: "work", label: "Work" },
  { id: "client", label: "Client" },
  { id: "contact", label: "Email" },
].map((item) => ({
  ...item,
  mark: <PenMark id={`stub-${item.id}`} shape="dash" />,
}));

export default function NotebookLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`home ${bodyFont.className} ${titleFont.variable}`}>
      <PageTurn
        order={PAGE_ORDER}
        header={<Stub name={PERSON_NAME} items={STUB_ITEMS} />}
      >
        {children}
      </PageTurn>
    </div>
  );
}
