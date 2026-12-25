import type { ReactElement } from "react";
import { CHART } from "../shared/chartTheme";

export function ChartDefs({ id }: { id: string }): ReactElement {
  return (
    <defs>
      <linearGradient id={`${id}-active`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={CHART.series} stopOpacity={0.22} />
        <stop offset="30%" stopColor={CHART.series} stopOpacity={0.12} />
        <stop offset="60%" stopColor={CHART.series} stopOpacity={0.04} />
        <stop offset="100%" stopColor={CHART.series} stopOpacity={0} />
      </linearGradient>

      <linearGradient id={`${id}-muted`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={CHART.muted} stopOpacity={0.18} />
        <stop offset="35%" stopColor={CHART.muted} stopOpacity={0.08} />
        <stop offset="100%" stopColor={CHART.muted} stopOpacity={0} />
      </linearGradient>

      <mask id={`${id}-mask`} maskContentUnits="objectBoundingBox">
        <rect x="0" y="0" width="1" height="1" fill="black" />
        <rect
          x="0"
          y="0"
          width="1"
          height="1"
          fill="white"
          style={{
            transform: "scaleX(var(--target-offset, 1))",
            transformOrigin: "left",
            transition: "transform 0.4s ease-out",
          }}
        />
      </mask>
    </defs>
  );
}
