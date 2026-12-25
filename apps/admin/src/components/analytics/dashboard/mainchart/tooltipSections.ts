import type { Point, TooltipSection } from "../shared/AnalyticsTooltip";
import {
  formatBounce,
  formatConversion,
  formatDuration,
} from "../shared/chartFormat";
import { revenueSections } from "../shared/tooltipBuilders";
import { revenueParts } from "../shared/revenue";
import type { ChartMetric } from "./metrics";

function visitorMeter(nw: number, rt: number): TooltipSection {
  return {
    meter: [
      { value: nw, color: "newVisitors", label: `${nw.toLocaleString()} new` },
      {
        value: rt,
        color: "returningVisitors",
        label: `${rt.toLocaleString()} returning`,
      },
    ],
  };
}

export function tooltipSections(metric: ChartMetric, periodLabel: string) {
  return (p: Point): TooltipSection[] => {
    switch (metric) {
      case "visitors": {
        const nw = p.raw("newVisitors");
        const rt = p.raw("returningVisitors");
        return [
          p.date,
          {
            label: "Visitors",
            value: p.raw("visitors").toLocaleString(),
            color: "newVisitors",
          },
          visitorMeter(nw, rt),
          "Unique people who visited.",
        ];
      }
      case "pageviews": {
        const pv = p.raw("pageviews");
        const vis = p.raw("visitors");
        return [
          p.date,
          { label: "Pageviews", value: pv.toLocaleString(), color: "series" },
          {
            label: "Pages / visitor",
            value: vis > 0 ? (pv / vis).toFixed(1) : "0",
            dim: true,
          },
          "Total page loads, repeat views included.",
        ];
      }
      case "sessions": {
        const se = p.raw("sessions");
        const pv = p.raw("pageviews");
        return [
          p.date,
          { label: "Sessions", value: se.toLocaleString(), color: "series" },
          {
            label: "Pages / session",
            value: se > 0 ? (pv / se).toFixed(1) : "0",
            dim: true,
          },
          "A visit ends after 30 minutes idle.",
        ];
      }
      case "conversionRate": {
        const paying = p.raw("payingVisitors");
        const vis = p.raw("visitors");
        return [
          p.date,
          {
            label: "Conversion",
            value: formatConversion(p.raw("conversionRate")),
            color: "series",
          },
          {
            label: "Buyers",
            value: `${paying.toLocaleString()} of ${vis.toLocaleString()}`,
            dim: true,
          },
          "Share of visitors who made a purchase.",
        ];
      }
      case "bounceRate":
        return [
          p.date,
          {
            label: "Bounce rate",
            value: formatBounce(p.raw("bounceRate")),
            color: "series",
          },
          "Share of sessions that left after one page.",
        ];
      case "sessionDuration":
        return [
          p.date,
          {
            label: "Session time",
            value: formatDuration(p.raw("sessionDuration")),
            color: "series",
          },
          "Average time from a visit's first event to its last.",
        ];
      case "revenue": {
        const vis = p.raw("visitors");
        const nw = p.raw("newVisitors");
        const rt = p.raw("returningVisitors");
        return [
          p.date,
          { label: "Visitors", value: vis.toLocaleString(), color: "series" },
          visitorMeter(nw, rt),
          ...revenueSections(revenueParts(p.revenue), vis),
          periodLabel,
        ];
      }
    }
  };
}
