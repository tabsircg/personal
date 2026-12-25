import type { OverviewMetrics } from "@/lib/analyticsTypes";
import {
  formatBounce,
  formatConversion,
  formatDuration,
  formatMoney,
  type FormattableMetric,
} from "../shared/chartFormat";
import { hasReversals, netRevenue } from "../shared/revenue";

export type ChartMetric = FormattableMetric;

export const METRIC_ORDER: ChartMetric[] = [
  "visitors",
  "revenue",
  "conversionRate",
  "pageviews",
  "sessions",
  "bounceRate",
  "sessionDuration",
];

const LABEL: Record<ChartMetric, string> = {
  visitors: "Visitors",
  revenue: "Revenue",
  conversionRate: "Conversion",
  pageviews: "Pageviews",
  sessions: "Sessions",
  bounceRate: "Bounce rate",
  sessionDuration: "Session time",
};

export const FALLING_IS_GOOD: ReadonlySet<ChartMetric> = new Set([
  "bounceRate",
]);

export function metricLabel(metric: ChartMetric, metrics: OverviewMetrics) {
  return metric === "revenue" && hasReversals(metrics.revenue)
    ? "Net revenue"
    : LABEL[metric];
}

export function metricValue(metric: ChartMetric, metrics: OverviewMetrics) {
  return metric === "revenue" ? netRevenue(metrics.revenue) : metrics[metric];
}

export function percentChange(
  metric: ChartMetric,
  current: OverviewMetrics,
  previous: OverviewMetrics,
): number | null {
  const before = metricValue(metric, previous);
  if (before === 0) return null;
  return Math.round(((metricValue(metric, current) - before) / before) * 100);
}

export function metricStatement(metric: ChartMetric, metrics: OverviewMetrics) {
  const value = metricValue(metric, metrics);
  const count = value.toLocaleString();
  switch (metric) {
    case "visitors":
      return `${count} ${value === 1 ? "visitor" : "visitors"}`;
    case "revenue":
      return `${formatMoney(value)} earned`;
    case "conversionRate":
      return `${formatConversion(value)} of visitors paid`;
    case "pageviews":
      return `${count} pages viewed`;
    case "sessions":
      return `${count} visits`;
    case "bounceRate":
      return `${formatBounce(value)} left after one page`;
    case "sessionDuration":
      return `${formatDuration(value)} on an average visit`;
  }
}
