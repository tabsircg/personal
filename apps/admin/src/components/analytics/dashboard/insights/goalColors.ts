import { alpha, CHART } from "../shared/chartTheme";

const INKS = [CHART.returningVisitors, CHART.series, CHART.revenue];
const DASHES = [undefined, "6 4", "2 4"];

export function goalInk(index: number) {
  const round = Math.floor(index / INKS.length);
  return {
    color: alpha(INKS[index % INKS.length], Math.max(0.4, 1 - round * 0.25)),
    dash: DASHES[round % DASHES.length],
  };
}
