"use client";

import { useShallow } from "zustand/react/shallow";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { Ledger, rankedMetrics } from "./shared/Ledger";
import { formatCountryName, CountryFlag } from "@/lib/countryUtils";

export function LocationsPanel() {
  const { locations, isLoading } = useAnalyticsStore(
    useShallow((s) => ({
      locations: s.locations,
      isLoading: s.locationsLoading,
    })),
  );

  return (
    <Ledger
      title="Where they are"
      isEmpty={!locations}
      isLoading={isLoading}
      tabs={[
        {
          value: "country",
          label: "Country",
          items: (locations?.countries ?? []).map((l) => ({
            name: formatCountryName(l.name),
            icon: <CountryFlag code={l.country} />,
            ...rankedMetrics(l.uv, l.revenue),
          })),
        },
        {
          value: "region",
          label: "Region",
          items: (locations?.regions ?? []).map((l) => ({
            name: l.name,
            icon: <CountryFlag code={l.country} />,
            ...rankedMetrics(l.uv, l.revenue),
          })),
        },
        {
          value: "city",
          label: "City",
          items: (locations?.cities ?? []).map((l) => ({
            name: l.region ? `${l.name}, ${l.region}` : l.name,
            icon: <CountryFlag code={l.country} />,
            ...rankedMetrics(l.uv, l.revenue),
          })),
        },
      ]}
    />
  );
}
