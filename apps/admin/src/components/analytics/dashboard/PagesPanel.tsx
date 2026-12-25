"use client";

import { useShallow } from "zustand/react/shallow";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { Ledger, rankedMetrics } from "./shared/Ledger";

import { Favicon } from "@/components/ui/favicon";

export function PagesPanel() {
  const { pages, isLoading } = useAnalyticsStore(
    useShallow((s) => ({
      pages: s.pages,
      isLoading: s.pagesLoading,
    })),
  );

  return (
    <Ledger
      title="What they read"
      isEmpty={!pages}
      isLoading={isLoading}
      tabs={[
        {
          value: "pages",
          label: "Page",
          items: (pages?.pages ?? []).map((p) => ({
            name: p.name,
            ...rankedMetrics(p.uv, p.revenue),
            raw: { pageviews: p.pageviews },
          })),
        },
        {
          value: "entry",
          label: "Entry page",
          items: (pages?.entryPages ?? []).map((p) => ({
            name: p.name,
            ...rankedMetrics(p.uv, p.revenue),
          })),
        },
        {
          value: "exit",
          label: "Exit link",
          items: (pages?.exitLinks ?? []).map((l) => ({
            name: l.name,
            icon: <Favicon source={l.name} />,
            ...rankedMetrics(l.uv, l.revenue),
            raw: { exits: l.exits },
          })),
        },
        {
          value: "hostname",
          label: "Hostname",
          items: (pages?.hostnames ?? []).map((h) => ({
            name: h.name,
            icon: <Favicon source={h.name} />,
            ...rankedMetrics(h.uv, h.revenue),
          })),
        },
      ]}
    />
  );
}
