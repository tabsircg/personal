"use client";

import { useMemo, useCallback, useRef } from "react";
import { useMotionValue, animate } from "motion/react";
import {
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import type { MouseHandlerDataParam } from "recharts";
import type { Granularity, TimeseriesPoint } from "@/lib/analyticsTypes";
import { AXIS, CHART } from "../shared/chartTheme";
import { AnalyticsTooltip } from "../shared/AnalyticsTooltip";
import {
  formatCurrency,
  formatMetric,
  formatTimestamp,
  headroomTop,
  niceStep,
} from "../shared/chartFormat";
import type { ChartMetric } from "./metrics";
import { renderSeries, toChartRow } from "./series";
import { ChartDefs } from "./chartDefs";
import { tooltipSections } from "./tooltipSections";

const CHART_ID = "overview";

interface MainChartProps {
  data: TimeseriesPoint[];
  granularity: Granularity;
  metric: ChartMetric;
  periodLabel: string;
}

const BOUNCE_AXIS = {
  domain: [0, 1] as [number, number],
  ticks: [0, 0.25, 0.5, 0.75, 1],
};

function revenueAxis(max: number): {
  ticks: number[];
  domain: [number, number];
} {
  if (max <= 0) return { ticks: [0], domain: [0, 1] };
  const step = niceStep(max / 3);
  const ticks: number[] = [];
  for (let v = 0; v <= max + step / 2; v += step) ticks.push(v);
  const top = ticks[ticks.length - 1];
  return { ticks, domain: [0, top / 0.6] };
}

export function MainChart({
  data,
  granularity,
  metric,
  periodLabel,
}: MainChartProps) {
  const isBounce = metric === "bounceRate";

  const rows = useMemo(() => data.map(toChartRow), [data]);

  const { ticks: revenueTicks, domain: revenueDomain } = useMemo(
    () => revenueAxis(Math.max(0, ...rows.map((r) => r.revenueExtent))),
    [rows],
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const front = useMotionValue(data.length - 1);
  const animControlRef = useRef<ReturnType<typeof animate> | null>(null);

  const handleMouseMove = useCallback(
    (state: MouseHandlerDataParam) => {
      if (!state || state.activeTooltipIndex == null) return;
      const idx = Number(state.activeTooltipIndex);
      if (Number.isNaN(idx)) return;

      if (data.length > 1) {
        const offset = idx / (data.length - 1);
        containerRef.current?.style.setProperty(
          "--target-offset",
          String(offset),
        );
      }

      animControlRef.current?.stop();
      animControlRef.current = animate(front, idx, {
        duration: 0.3,
        ease: "easeOut",
      });
    },
    [data.length, front],
  );

  const handleMouseLeave = useCallback(() => {
    containerRef.current?.style.setProperty("--target-offset", "1");
    animControlRef.current?.stop();
    animControlRef.current = animate(front, data.length - 1, {
      duration: 0.3,
      ease: "easeOut",
    });
  }, [data.length, front]);

  const tooltipSecs = useMemo(
    () => tooltipSections(metric, periodLabel),
    [metric, periodLabel],
  );

  const series = useMemo(
    () => renderSeries(metric, front, CHART_ID),
    [metric, front],
  );

  const xTicks = useMemo(() => rows.map((r) => r.timestamp), [rows]);

  return (
    <div ref={containerRef} className="h-72 md:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={rows}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <ChartDefs id={CHART_ID} />
          <CartesianGrid
            yAxisId={metric === "revenue" ? "revenue" : "left"}
            vertical={false}
            stroke={CHART.grid}
          />
          <XAxis
            dataKey="timestamp"
            type="number"
            domain={["dataMin", "dataMax"]}
            ticks={xTicks}
            tickFormatter={(ts) => formatTimestamp(ts, granularity)}
            {...AXIS}
            interval="preserveStartEnd"
            minTickGap={50}
            padding={
              metric === "revenue"
                ? { left: 16, right: 16 }
                : { left: 0, right: 0 }
            }
          />
          <YAxis
            yAxisId="left"
            domain={isBounce ? BOUNCE_AXIS.domain : [0, headroomTop]}
            {...(isBounce ? { ticks: BOUNCE_AXIS.ticks } : {})}
            tickFormatter={(value) =>
              formatMetric(metric === "revenue" ? "visitors" : metric, value)
            }
            {...AXIS}
            width={56}
            allowDecimals={
              metric === "bounceRate" || metric === "conversionRate"
            }
          />
          {metric === "revenue" && (
            <YAxis
              yAxisId="revenue"
              orientation="right"
              domain={revenueDomain}
              ticks={revenueTicks}
              tickFormatter={formatCurrency}
              {...AXIS}
              width={48}
            />
          )}
          <AnalyticsTooltip sections={tooltipSecs} />
          {series}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
