import { Odometer } from "@zyncat/ui/odometer";
import type { OverviewMetrics } from "@/lib/analyticsTypes";
import { cn } from "@/lib/utils";
import { formatMetric, formatSignedCurrency } from "../shared/chartFormat";
import {
  FALLING_IS_GOOD,
  METRIC_ORDER,
  metricLabel,
  metricValue,
  percentChange,
  type ChartMetric,
} from "./metrics";

export function Answers({
  current,
  previous,
  picked,
  onPick,
}: {
  current: OverviewMetrics;
  previous: OverviewMetrics;
  picked: ChartMetric;
  onPick: (metric: ChartMetric) => void;
}) {
  return (
    <div className="answers" role="radiogroup" aria-label="Metric on the chart">
      {METRIC_ORDER.map((metric) => (
        <button
          key={metric}
          type="button"
          role="radio"
          aria-checked={metric === picked}
          onClick={() => onPick(metric)}
          className={cn("answer", metric === picked && "on-ink")}
        >
          <span className="answer-label">{metricLabel(metric, current)}</span>
          <Odometer
            className="answer-value"
            value={metricValue(metric, current)}
            format={
              metric === "revenue"
                ? formatSignedCurrency
                : (value) => formatMetric(metric, value)
            }
          />
          <Change metric={metric} current={current} previous={previous} />
        </button>
      ))}
    </div>
  );
}

function Change({
  metric,
  current,
  previous,
}: {
  metric: ChartMetric;
  current: OverviewMetrics;
  previous: OverviewMetrics;
}) {
  const change = percentChange(metric, current, previous);
  if (change === null) return null;
  const isGood = change < 0 === FALLING_IS_GOOD.has(metric);

  return (
    <span
      className={cn(
        "answer-change",
        change === 0 ? "text-muted" : isGood ? "text-success" : "text-danger",
      )}
    >
      {change > 0 ? "+" : change < 0 ? "−" : ""}
      {Math.abs(change)}%
    </span>
  );
}
