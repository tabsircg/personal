"use client";

import { useShallow } from "zustand/react/shallow";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { Ledger, rankedMetrics } from "./shared/Ledger";
import { SystemIcon } from "./shared/SystemIcon";

export function SystemPanel() {
  const { system, isLoading } = useAnalyticsStore(
    useShallow((s) => ({
      system: s.system,
      isLoading: s.systemLoading,
    })),
  );

  return (
    <Ledger
      title="What they use"
      isEmpty={!system}
      isLoading={isLoading}
      tabs={[
        {
          value: "browser",
          label: "Browser",
          items: (system?.browsers ?? []).map((s) => ({
            name: s.name,
            icon: <SystemIcon kind="browser" name={s.name} />,
            ...rankedMetrics(s.uv, s.revenue),
          })),
        },
        {
          value: "os",
          label: "OS",
          items: (system?.os ?? []).map((s) => ({
            name: s.name,
            icon: <SystemIcon kind="os" name={s.name} />,
            ...rankedMetrics(s.uv, s.revenue),
          })),
        },
        {
          value: "device",
          label: "Device",
          items: (system?.devices ?? []).map((s) => ({
            name: s.name,
            icon: <SystemIcon kind="device" name={s.name} />,
            ...rankedMetrics(s.uv, s.revenue),
          })),
        },
      ]}
    />
  );
}
