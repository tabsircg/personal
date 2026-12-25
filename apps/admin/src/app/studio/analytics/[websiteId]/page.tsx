"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowsClockwise, CaretDown } from "@phosphor-icons/react";
import { useShallow } from "zustand/react/shallow";
import { Button, buttonClass } from "@zyncat/ui/button";
import { Select } from "@zyncat/ui/select";
import { Blank, Blanks } from "@/components/blank";
import {
  BotPanel,
  InsightsCard,
  LocationsPanel,
  OverviewCard,
  PagesPanel,
  SourcesPanel,
  SystemPanel,
  useAnalyticsStore,
} from "@/components/analytics/dashboard";
import type { Granularity, Period } from "@/components/analytics/dashboard";
import { PageHeader } from "@/components/ui/common/PageHeader";
import { routes } from "@/config/routes";
import { useWebsites } from "@/hooks/useWebsites";

const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "last7d", label: "Last 7 days" },
  { value: "last30d", label: "Last 30 days" },
  { value: "last90d", label: "Last 90 days" },
];

const GRANULARITY_OPTIONS: { value: Granularity; label: string }[] = [
  { value: "hourly", label: "By hour" },
  { value: "daily", label: "By day" },
  { value: "weekly", label: "By week" },
];

export default function WebsiteDetailPage() {
  const { websiteId } = useParams<{ websiteId: string }>();
  const { data: websites, isLoading } = useWebsites();
  const website = websites?.find((site) => site.id === websiteId);
  const period = useAnalyticsStore((s) => s.period);
  const fetchAll = useAnalyticsStore((s) => s.fetchAll);

  useEffect(() => {
    fetchAll(websiteId, period);
  }, [websiteId, fetchAll, period]);

  if (websites && !website) {
    return (
      <div className="flex flex-col items-start gap-5 py-10">
        <h1 className="head text-display">This site isn’t here</h1>
        <p className="text-secondary">
          It was deleted, or the address is wrong.
        </p>
        <Link href={routes.analytics} className={buttonClass()}>
          See your sites
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title={
          isLoading ? (
            <Blanks label="Loading the site">
              <Blank w="16rem" h="2.5rem" />
            </Blanks>
          ) : (
            website?.name
          )
        }
      >
        <PeriodControls />
      </PageHeader>

      <div className="flex flex-col gap-16">
        <OverviewCard />
        <div className="grid gap-x-14 gap-y-16 lg:grid-cols-2">
          <SourcesPanel />
          <LocationsPanel />
        </div>
        <InsightsCard />
        <div className="grid gap-x-14 gap-y-16 lg:grid-cols-2">
          <PagesPanel />
          <SystemPanel />
        </div>
        <BotPanel />
      </div>
    </>
  );
}

function PeriodControls() {
  const { period, granularity, isLoading } = useAnalyticsStore(
    useShallow((s) => ({
      period: s.period,
      granularity: s.granularity,
      isLoading: s.mainLoading,
    })),
  );
  const { setPeriod, setGranularity, refresh } = useAnalyticsStore.getState();

  return (
    <>
      <Picker
        label="Period"
        value={period}
        options={PERIOD_OPTIONS}
        onPick={setPeriod}
      />
      <Picker
        label="Detail"
        value={granularity}
        options={GRANULARITY_OPTIONS}
        onPick={setGranularity}
      />
      <Button
        variant="ghost"
        iconOnly
        onClick={refresh}
        loading={isLoading}
        aria-label="Refresh"
      >
        <ArrowsClockwise />
      </Button>
    </>
  );
}

function Picker<T extends string>({
  label,
  value,
  options,
  onPick,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onPick: (value: T) => void;
}) {
  return (
    <Select
      ariaLabel={label}
      value={value}
      options={options}
      onChange={(next) => {
        const picked = options.find((option) => option.value === next);
        if (picked) onPick(picked.value);
      }}
      trigger={({ selected }) => (
        <Button variant="secondary">
          {selected?.label ?? label}
          <CaretDown size={14} />
        </Button>
      )}
    />
  );
}
