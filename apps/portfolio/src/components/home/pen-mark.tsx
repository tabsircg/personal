import type { CSSProperties } from "react";
import { PEN_SHAPES, type PenShapeName } from "./pen-shapes";

const MASK_MARGIN = 12;

interface PenMarkProps {
  id: string;
  shape: PenShapeName;
}

export function PenMark({ id, shape }: PenMarkProps) {
  const { viewBox, strokes } = PEN_SHAPES[shape];
  const [, , width, height] = viewBox.split(" ").map(Number);

  return (
    <svg
      className={`home__pen home__pen--${shape}`}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {strokes.map((stroke, index) => (
        <g key={stroke.guide}>
          <mask
            id={`${id}-${index}`}
            maskUnits="userSpaceOnUse"
            x={-MASK_MARGIN}
            y={-MASK_MARGIN}
            width={width + MASK_MARGIN * 2}
            height={height + MASK_MARGIN * 2}
          >
            <path
              d={stroke.guide}
              pathLength={1}
              style={
                {
                  "--from": stroke.from,
                  "--share": stroke.share,
                } as CSSProperties
              }
            />
          </mask>
          <path d={stroke.shape} mask={`url(#${id}-${index})`} />
        </g>
      ))}
    </svg>
  );
}
