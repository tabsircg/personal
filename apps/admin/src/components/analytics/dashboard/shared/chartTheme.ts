import type { CSSProperties } from "react";
import type { ReversalKind } from "./revenue";

export function alpha(color: string, a: number): string {
  return `color-mix(in oklab, ${color} ${Math.round(a * 100)}%, transparent)`;
}

const teal = "var(--accent)";
const ink = "var(--text-strong)";
const money = "var(--chart-money)";

export const CHART = {
  series: teal,
  newVisitors: teal,
  returningVisitors: ink,
  revenue: money,
  charged: money,
  refund: alpha(money, 0.52),
  dispute: alpha(money, 0.78),
  muted: "var(--text-muted)",
  grid: "var(--border-subtle)",
  surface: "var(--bg-surface)",
} as const;

export const AXIS = {
  tick: { fontSize: 13, fill: CHART.muted },
  tickLine: false,
  axisLine: false,
} as const;

export type ChartColors = keyof typeof CHART;

export const REVERSAL = {
  refund: {
    fill: alpha(money, 0.12),
    stroke: alpha(money, 0.5),
    dash: "1.5 2.5",
    borderStyle: "dotted",
  },
  dispute: {
    fill: alpha(money, 0.24),
    stroke: alpha(money, 0.62),
    dash: "3 2",
    borderStyle: "dashed",
  },
} as const satisfies Record<
  ReversalKind,
  {
    fill: string;
    stroke: string;
    dash: string;
    borderStyle: "dotted" | "dashed";
  }
>;

export function isReversalColor(color: ChartColors): color is ReversalKind {
  return color === "refund" || color === "dispute";
}

export function swatchStyle(color: ChartColors): CSSProperties {
  if (color === "charged")
    return {
      background: "transparent",
      border: `1px solid ${alpha(money, 0.5)}`,
    };
  if (!isReversalColor(color)) return { background: CHART[color] };
  const { fill, stroke, borderStyle } = REVERSAL[color];
  return { background: fill, border: `1px ${borderStyle} ${stroke}` };
}
