"use client";

import { useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@zyncat/ui/button";
import { Blank, Blanks } from "@/components/blank";
import { PenUnderline } from "@/components/pen/pen-mark";
import { cn } from "@/lib/utils";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { PERIOD_LABEL, PREVIOUS_PERIOD_LABEL } from "../shared/chartFormat";
import { CHART } from "../shared/chartTheme";
import { Answers } from "./Answers";
import { MainChart } from "./MainChartGraph";
import {
  METRIC_ORDER,
  metricStatement,
  percentChange,
  type ChartMetric,
} from "./metrics";

const LEGEND: Partial<Record<ChartMetric, { label: string; color: string }[]>> =
  {
    visitors: [
      { label: "New", color: CHART.newVisitors },
      { label: "Returning", color: CHART.returningVisitors },
    ],
    revenue: [
      { label: "Visitors", color: CHART.series },
      { label: "Revenue", color: CHART.revenue },
    ],
  };

export function OverviewCard() {
  const [metric, setMetric] = useState<ChartMetric>("visitors");
  const { main, mainLoading, granularity, period, refresh } = useAnalyticsStore(
    useShallow((s) => ({
      main: s.main,
      mainLoading: s.mainLoading,
      granularity: s.granularity,
      period: s.period,
      refresh: s.refresh,
    })),
  );

  if (!main && mainLoading) return <OverviewBlank />;

  if (!main) {
    return (
      <div className="flex flex-col items-start gap-4 py-16">
        <h2 className="head text-title-lg">The numbers didn’t arrive</h2>
        <p className="max-w-prose text-secondary">
          Nothing is lost. Your site is still being counted.
        </p>
        <Button onClick={refresh}>Try again</Button>
      </div>
    );
  }

  const change = percentChange(metric, main.current, main.previous);
  const legend = LEGEND[metric];

  return (
    <div className={cn("overview", mainLoading && "is-stale")}>
      <Answers
        current={main.current}
        previous={main.previous}
        picked={metric}
        onPick={setMetric}
      />
      <div className="flex min-w-0 flex-col gap-6">
        <h2 key={metric} className="rise head text-title-lg text-balance">
          {metricStatement(metric, main.current)}
          {change !== null && (
            <>
              ,{" "}
              {change === 0 ? (
                "the same as"
              ) : (
                <>
                  <PenUnderline delay={0.35}>
                    {change > 0 ? "up" : "down"} {Math.abs(change)}%
                  </PenUnderline>{" "}
                  on
                </>
              )}{" "}
              {PREVIOUS_PERIOD_LABEL[period] ?? "the period before"}
            </>
          )}
        </h2>
        <MainChart
          data={main.timeseries}
          granularity={granularity}
          metric={metric}
          periodLabel={PERIOD_LABEL[period] ?? period}
        />
        {legend && (
          <ul className="flex gap-5 text-caption text-secondary">
            {legend.map(({ label, color }) => (
              <li key={label} className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ background: color }}
                />
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function OverviewBlank() {
  return (
    <Blanks label="Loading the numbers" className="overview">
      <div className="answers">
        {METRIC_ORDER.map((metric) => (
          <div key={metric} className="answer">
            <Blank w="4.5rem" />
            <Blank w="5.5rem" h="1.75rem" />
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-col gap-6">
        <Blank w="70%" h="2rem" />
        <div className="h-72 md:h-96">
          <Blank box h="100%" />
        </div>
      </div>
    </Blanks>
  );
}
