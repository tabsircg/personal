import { useId, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { PEN, type PenShape } from "./pen-strokes";

const BLEED = 20;

export function PenMark({
  shape,
  width,
  delay = 0,
  stretched = false,
  className,
}: {
  shape: PenShape;
  width?: number | string;
  delay?: number;
  stretched?: boolean;
  className?: string;
}) {
  const id = useId().replace(/[^\w-]/g, "");
  const { box, strokes } = PEN[shape];
  const [wide, tall] = box;

  return (
    <svg
      className={cn("pen-mark", className)}
      viewBox={`0 0 ${wide} ${tall}`}
      width={width ?? wide}
      preserveAspectRatio={stretched ? "none" : undefined}
      style={
        {
          "--pen-delay": `${delay}s`,
          ...(stretched ? {} : { aspectRatio: `${wide} / ${tall}` }),
        } as CSSProperties
      }
      aria-hidden
    >
      {strokes.map(({ ink, path }, index) => (
        <g key={index}>
          <mask
            id={`${id}-${index}`}
            maskUnits="userSpaceOnUse"
            x={-BLEED}
            y={-BLEED}
            width={wide + BLEED * 2}
            height={tall + BLEED * 2}
          >
            <path
              className="pen-mark-reveal"
              style={{ "--stroke": index } as CSSProperties}
              d={path}
              pathLength={1}
              fill="none"
              stroke="#fff"
              strokeWidth={13}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </mask>
          <path mask={`url(#${id}-${index})`} d={ink} fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

export function PenUnderline({
  delay,
  children,
}: {
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <PenMark
        shape="under"
        stretched
        width="100%"
        delay={delay}
        className="absolute top-full left-0 -mt-1 h-2"
      />
    </span>
  );
}

export function PenNote({
  delay = 0,
  children,
}: {
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <span
      className="pen-note"
      style={{ "--pen-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </span>
  );
}
