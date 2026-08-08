import { cn } from "@/lib/utils";
import { ContourSVG } from "./contour-svg";
import { CoordOverlay } from "./coord-overlay";

/* Taller than viewport so parallax never reveals an empty edge. */
const PLANE = "absolute inset-x-0 top-[-20vh] h-[240vh] will-change-transform";

/* Parallax planes get their translate written by scroll-island.tsx;
   section tint is pure CSS off [data-active-section] on <html>. */
export function Atmosphere() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-ink"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_110%,color-mix(in_oklab,var(--color-accent)_4.5%,transparent),transparent_55%),radial-gradient(90%_70%_at_50%_-10%,color-mix(in_oklab,var(--color-ink-3)_55%,transparent),transparent_65%),linear-gradient(180deg,#0c0b0a_0%,#100e0c_50%,#14110e_100%)]"></div>

      <div id="atm-far" className={cn(PLANE)}>
        <ContourSVG />
      </div>

      <div id="atm-near" className={cn(PLANE)}>
        <CoordOverlay />
      </div>

      <div className="atm-tint absolute inset-0"></div>

      <div className="atm-grain"></div>
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_55%,color-mix(in_oklab,black_35%,transparent)_100%),radial-gradient(ellipse_at_top,transparent_70%,color-mix(in_oklab,black_25%,transparent)_100%)]"></div>
    </div>
  );
}
