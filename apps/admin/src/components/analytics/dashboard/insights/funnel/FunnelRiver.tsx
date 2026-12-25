"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { formatCount } from "../../shared/chartFormat";
import { FunnelStepCard } from "./FunnelStepCard";
import type { RiverStep } from "./index";

const RIVER_H = 300;
const FOOT_H = 84;
const CY = RIVER_H / 2;
const MARGIN = 24;
const MAX_HALF = CY - MARGIN;
const MIN_HALF = 8;
const GROW = 10;
const STROKE = 10;
const STROKE_HOVER = 20;
const STROKE_OP = 0.4;
const CARD_W = 288;
const REVEAL = "d .4s cubic-bezier(.22,1,.36,1), stroke-width .3s";

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setW(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

function shade(i: number, n: number) {
  const depth = n > 1 ? i / (n - 1) : 1;
  return `color-mix(in oklab, var(--accent) ${Math.round(16 + depth * 84)}%, var(--bg-surface))`;
}

export function FunnelRiver({ steps }: { steps: RiverStep[] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const cardRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef({ x: 0, y: 0 });
  const [hover, setHover] = useState<number | null>(null);

  const n = steps.length;

  const placeCard = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    const { x, y } = cursorRef.current;
    const left = Math.max(
      8,
      Math.min(x - CARD_W / 2, window.innerWidth - CARD_W - 8),
    );
    const above = y - card.offsetHeight - 12;
    const top =
      above >= 8
        ? above
        : Math.min(y + 18, window.innerHeight - card.offsetHeight - 8);
    card.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  }, []);

  useLayoutEffect(placeCard, [hover, placeCard]);

  if (w === 0 || n === 0) {
    return <div ref={ref} className="relative size-full" />;
  }

  const colW = w / n;
  const maxValue = Math.max(...steps.map((s) => s.value), 1);
  const boundHalf = (i: number) =>
    Math.max(MIN_HALF, (steps[Math.min(i, n - 1)].value / maxValue) * MAX_HALF);

  const slicePaths = (i: number, g: number) => {
    const xL = i * colW;
    const xR = (i + 1) * colW;
    const mid = (xL + xR) / 2;
    const hL = boundHalf(i) + g;
    const hR = boundHalf(i + 1) + g;
    const top = `M ${xL} ${CY - hL} C ${mid} ${CY - hL}, ${mid} ${CY - hR}, ${xR} ${CY - hR}`;
    const bot = `M ${xR} ${CY + hR} C ${mid} ${CY + hR}, ${mid} ${CY + hL}, ${xL} ${CY + hL}`;
    const fill = `M ${xL} ${CY - hL} C ${mid} ${CY - hL}, ${mid} ${CY - hR}, ${xR} ${CY - hR} L ${xR} ${CY + hR} C ${mid} ${CY + hR}, ${mid} ${CY + hL}, ${xL} ${CY + hL} Z`;
    return { edges: `${top} ${bot}`, fill };
  };

  const halfAt = (x: number) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(x / colW)));
    const t = (x - i * colW) / colW;
    const s = t * t * (3 - 2 * t);
    return boundHalf(i) + (boundHalf(i + 1) - boundHalf(i)) * s;
  };

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    if (x >= 0 && x <= w && Math.abs(y - CY) <= halfAt(x) + 3) {
      const nextHover = Math.min(n - 1, Math.max(0, Math.floor(x / colW)));
      cursorRef.current = { x: e.clientX, y: e.clientY };

      if (hover !== nextHover) {
        setHover(nextHover);
      }
      placeCard();
    } else if (hover !== null) {
      setHover(null);
    }
  };

  return (
    <div
      ref={ref}
      className="rise relative size-full"
      onMouseMove={onMove}
      onMouseLeave={() => setHover(null)}
    >
      <svg
        viewBox={`0 0 ${w} ${RIVER_H}`}
        width={w}
        height={RIVER_H}
        className="pointer-events-none absolute inset-x-0 top-0 block"
      >
        {steps.slice(1).map((_, k) => {
          const i = k + 1;
          const x = i * colW;
          const h = boundHalf(i);
          return (
            <g key={i} className="stroke-(--border-subtle)">
              <line x1={x} y1={MARGIN} x2={x} y2={CY - h} strokeWidth={1} />
              <line
                x1={x}
                y1={CY + h}
                x2={x}
                y2={RIVER_H - MARGIN}
                strokeWidth={1}
              />
            </g>
          );
        })}

        <g>
          {steps.map((_, i) => {
            const on = hover === i;
            const { edges, fill } = slicePaths(i, on ? GROW : 0);
            const color = shade(i, n);
            return (
              <g key={i}>
                <path
                  d={edges}
                  fill="none"
                  stroke={color}
                  strokeOpacity={STROKE_OP}
                  strokeWidth={on ? STROKE_HOVER : STROKE}
                  style={{ d: `path("${edges}")`, transition: REVEAL }}
                />
                <path
                  d={fill}
                  fill={color}
                  style={{ d: `path("${fill}")`, transition: REVEAL }}
                />
              </g>
            );
          })}
        </g>
      </svg>

      {steps.slice(1).map((s, idx) => {
        const i = idx + 1;
        const drop = s.dropoffFromPrevious;
        const gain = drop < 0;
        return (
          <div
            key={i}
            className="pointer-events-none absolute z-20 -translate-1/2"
            style={{ left: (i / n) * w, top: CY }}
          >
            <span
              className={cn(
                "flex items-center gap-0.5 rounded-full bg-surface px-2.5 py-0.5 text-micro tnum shadow-paper",
                gain ? "text-success" : "text-secondary",
              )}
            >
              {gain ? "+" : "−"}
              {Math.abs(drop).toFixed(1)}%
            </span>
          </div>
        );
      })}

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 grid"
        style={{
          height: FOOT_H,
          gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
        }}
      >
        {steps.map((s, i) => (
          <div key={i} className="min-w-0 pt-3 pr-3">
            <div className="head text-heading tnum">{formatCount(s.value)}</div>
            <div
              className="truncate text-caption text-secondary"
              title={s.name}
            >
              {s.name}
            </div>
          </div>
        ))}
      </div>

      {hover !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={cardRef}
            className="pointer-events-none fixed top-0 left-0 z-50"
          >
            <FunnelStepCard steps={steps} index={hover} />
          </div>,
          document.body,
        )}
    </div>
  );
}
