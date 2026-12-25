"use client";

import { memo, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import type {
  GoalMetric,
  GoalSeriesPoint,
  Granularity,
} from "@/lib/analyticsTypes";
import { AXIS, CHART } from "../shared/chartTheme";
import {
  AnalyticsTooltip,
  type Point,
  type TooltipSection,
} from "../shared/AnalyticsTooltip";
import {
  formatCount,
  formatTimestamp,
  headroomTop,
} from "../shared/chartFormat";
import { goalInk } from "./goalColors";

export const GoalsChart = memo(function GoalsChart({
  series,
  goals,
  granularity,
  yMax,
}: {
  series: GoalSeriesPoint[];
  goals: GoalMetric[];
  granularity: Granularity;
  yMax: number;
}) {
  const sections = useMemo(
    () =>
      (p: Point): TooltipSection[] => {
        const activeGoals = goals.filter((g) => p.raw(g.name) > 0);
        const rows: TooltipSection[] = [
          p.date,
          ...activeGoals.map((g) => ({
            label: (
              <span className="flex items-center gap-1.5">
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ background: goalInk(goals.indexOf(g)).color }}
                />
                <span>{g.name}</span>
              </span>
            ),
            value: formatCount(p.raw(g.name)),
          })),
        ];

        if (activeGoals.length > 1) {
          const sum = activeGoals.reduce((s, g) => s + p.raw(g.name), 0);
          rows.push({
            label: "Total completions",
            value: formatCount(sum),
            dim: true,
          });
        }

        return rows;
      },
    [goals],
  );

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={series}
        margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
      >
        <CartesianGrid vertical={false} stroke={CHART.grid} />
        <XAxis
          dataKey="timestamp"
          type="number"
          domain={["dataMin", "dataMax"]}
          ticks={series.map((p) => p.timestamp)}
          tickFormatter={(t) => formatTimestamp(t, granularity)}
          {...AXIS}
          interval="preserveStartEnd"
          minTickGap={50}
        />
        <YAxis
          domain={[0, headroomTop(yMax)]}
          {...AXIS}
          width={40}
          tickFormatter={formatCount}
        />
        <AnalyticsTooltip sections={sections} />
        {goals.map((g, i) => (
          <Line
            key={g.name}
            dataKey={g.name}
            type="monotone"
            stroke={goalInk(i).color}
            strokeDasharray={goalInk(i).dash}
            strokeWidth={2}
            dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
});
