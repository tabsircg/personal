"use client";

import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { CaretDown } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import { Select } from "@zyncat/ui/select";
import { Favicon } from "@/components/ui/favicon";
import {
  CAMPAIGN_DIMENSIONS,
  type CampaignDimension,
  type ChannelMetric,
  type SourceMetric,
} from "@/lib/analyticsTypes";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { formatCount } from "../shared/chartFormat";
import { Ledger, rankedMetrics, type RankedItem } from "../shared/Ledger";
import { NO_REVENUE } from "../shared/revenue";

function sourceItem(metric: ChannelMetric | SourceMetric): RankedItem {
  const { newVisitors, returningVisitors } = metric;
  return {
    name: metric.name,
    ...rankedMetrics(newVisitors + returningVisitors, metric.revenue),
    raw: { newVisitors, returningVisitors },
  };
}

const referrerItem = (metric: SourceMetric): RankedItem => ({
  ...sourceItem(metric),
  name: metric.name || metric.channel,
  icon: <Favicon source={metric.name} />,
});

function channelItem(
  channel: ChannelMetric,
  referrers: SourceMetric[],
): RankedItem {
  const named = referrers.filter((r) => r.channel === channel.name && r.name);
  return {
    ...sourceItem(channel),
    parts:
      named.length > 1
        ? named.map(referrerItem)
        : [
            {
              name: "New visitors",
              ...rankedMetrics(channel.newVisitors, NO_REVENUE),
            },
            {
              name: "Returning visitors",
              ...rankedMetrics(channel.returningVisitors, NO_REVENUE),
            },
          ],
  };
}

const isDimension = (value: string): value is CampaignDimension =>
  CAMPAIGN_DIMENSIONS.some((dimension) => dimension === value);

export function SourcesPanel() {
  const { sources, isLoading } = useAnalyticsStore(
    useShallow((s) => ({ sources: s.sources, isLoading: s.sourcesLoading })),
  );
  const [dimension, setDimension] = useState<CampaignDimension | null>(null);

  const referrers = sources?.referrers ?? [];
  const campaigns = sources?.campaigns;
  const tagged =
    (dimension ? campaigns?.dims[dimension] : campaigns?.all) ?? [];

  return (
    <Ledger
      title="Where they come from"
      isEmpty={!sources}
      isLoading={isLoading}
      tabs={[
        {
          value: "channel",
          label: "Channel",
          items: (sources?.channels ?? []).map((c) =>
            channelItem(c, referrers),
          ),
        },
        {
          value: "referrer",
          label: "Referrer",
          items: referrers.map(referrerItem),
        },
        {
          value: "campaign",
          label: "Campaign",
          items: tagged.map((c) => ({
            name: c.name,
            ...rankedMetrics(c.uv, c.revenue),
          })),
          control: (
            <Select
              ariaLabel="Campaign parameter"
              value={dimension ?? "all"}
              onChange={(value) =>
                setDimension(isDimension(value) ? value : null)
              }
              options={[
                {
                  value: "all",
                  label: "All parameters",
                  description: `${formatCount(campaigns?.allTotal ?? 0)} visitors`,
                },
                ...CAMPAIGN_DIMENSIONS.map((d) => ({
                  value: d,
                  label: d,
                  description: `${formatCount(campaigns?.totals[d] ?? 0)} visitors`,
                })),
              ]}
              trigger={({ selected }) => (
                <Button variant="ghost" size="sm">
                  {selected?.label}
                  <CaretDown size={14} />
                </Button>
              )}
            />
          ),
        },
        {
          value: "keyword",
          label: "Keyword",
          content: (
            <p className="max-w-prose py-10 text-secondary">
              Search keywords need a Google Search Console connection. It’s
              coming soon.
            </p>
          ),
        },
      ]}
    />
  );
}
