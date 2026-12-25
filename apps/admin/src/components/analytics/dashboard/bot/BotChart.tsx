"use client";

import { useRef } from "react";
import {
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
  type MouseHandlerDataParam,
} from "recharts";
import type { BotCategory } from "@tabsircg/schemas/analytics";
import type { BotTimeseriesPoint, Granularity } from "@/lib/analyticsTypes";
import { ChartDefs } from "../mainchart/chartDefs";
import { singleArea } from "../mainchart/series";
import { AnalyticsTooltip } from "../shared/AnalyticsTooltip";
import {
  formatCount,
  formatTimestamp,
  headroomTop,
} from "../shared/chartFormat";
import { AXIS, CHART } from "../shared/chartTheme";
import { categoryMeta } from "./botRegistry";

const CHART_ID = "bots";

export function BotChart({
  data,
  category,
  granularity,
}: {
  data: BotTimeseriesPoint[];
  category: BotCategory;
  granularity: Granularity;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const revealUpTo = (offset: number) =>
    ref.current?.style.setProperty("--target-offset", String(offset));

  const onMove = ({ activeTooltipIndex }: MouseHandlerDataParam) => {
    if (activeTooltipIndex != null && data.length > 1)
      revealUpTo(Number(activeTooltipIndex) / (data.length - 1));
  };

  return (
    <div ref={ref} className="h-72 min-w-0 md:h-96 lg:col-span-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
          onMouseMove={onMove}
          onMouseLeave={() => revealUpTo(1)}
        >
          <ChartDefs id={CHART_ID} />
          <CartesianGrid vertical={false} stroke={CHART.grid} yAxisId="left" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(ts) => formatTimestamp(ts, granularity)}
            {...AXIS}
            interval="preserveStartEnd"
            minTickGap={50}
          />
          <YAxis
            yAxisId="left"
            domain={[0, headroomTop]}
            {...AXIS}
            width={48}
            allowDecimals={false}
            tickFormatter={formatCount}
          />
          <AnalyticsTooltip
            sections={(p) => [
              p.date,
              {
                color: "series",
                label: categoryMeta(category).label,
                value: p.raw(category).toLocaleString(),
              },
            ]}
          />
          {singleArea(category, CHART_ID)}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
