"use client";

import { useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import type { GoalMetric } from "@/lib/analyticsTypes";
import { cn } from "@/lib/utils";
import { NotLoaded } from "../shared/Ledger";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { GoalsChart } from "./GoalsChart";
import { goalInk } from "./goalColors";

export function GoalsTab({ query }: { query: string }) {
  const { goals, granularity } = useAnalyticsStore(
    useShallow((s) => ({ goals: s.goals, granularity: s.granularity })),
  );
  const [selected, setSelected] = useState<string | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);

  const yMax = useMemo(
    () =>
      Math.max(
        0,
        ...(goals?.series ?? []).flatMap((point) =>
          goals.goals.map((goal) => point[goal.name] ?? 0),
        ),
      ),
    [goals],
  );

  if (!goals) return <NotLoaded />;

  if (goals.goals.length === 0) {
    return (
      <p className="max-w-prose py-10 text-secondary">
        No goals in this period. They appear here once your site sends an event.
      </p>
    );
  }

  const ranked = goals.goals;
  const filtered = ranked.filter((goal) =>
    goal.name.toLowerCase().includes(query.toLowerCase()),
  );

  const focusLine = (name: string | null) => {
    const focused = ranked.findIndex((goal) => goal.name === name);
    chartRef.current
      ?.querySelectorAll<SVGElement>(".recharts-line")
      .forEach((line, index) => {
        line.style.transition = "opacity 200ms";
        line.style.opacity = focused < 0 || index === focused ? "1" : "0.12";
      });
  };

  const toggle = (name: string) => {
    const next = selected === name ? null : name;
    setSelected(next);
    focusLine(next);
  };

  return (
    <div className="grid gap-8 pt-6 lg:grid-cols-3">
      <div ref={chartRef} className="h-72 min-w-0 md:h-96 lg:col-span-2">
        <GoalsChart
          series={goals.series}
          goals={ranked}
          granularity={granularity}
          yMax={yMax}
        />
      </div>
      <div
        className="max-h-96 overflow-y-auto"
        onPointerLeave={() => focusLine(selected)}
      >
        {filtered.length === 0 && (
          <p className="py-6 text-secondary">No goal matches “{query}”.</p>
        )}
        {filtered.map((goal) => (
          <GoalRow
            key={goal.name}
            goal={goal}
            ink={goalInk(ranked.indexOf(goal)).color}
            isSelected={selected === goal.name}
            onEnter={() => focusLine(goal.name)}
            onClick={() => toggle(goal.name)}
          />
        ))}
      </div>
    </div>
  );
}

function GoalRow({
  goal,
  ink,
  isSelected,
  onEnter,
  onClick,
}: {
  goal: GoalMetric;
  ink: string;
  isSelected: boolean;
  onEnter: () => void;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onPointerEnter={onEnter}
      onClick={onClick}
      className={cn(
        "ledger-row w-full cursor-pointer text-left",
        isSelected && "on-ink rounded-md",
      )}
    >
      <span
        className="size-2.5 shrink-0 rounded-full"
        style={{ background: ink }}
      />
      <span className="min-w-0 flex-1 truncate">{goal.name}</span>
      <span className="ledger-figure text-muted tnum">
        {(goal.conversionRate * 100).toFixed(1)}%
      </span>
      <span className="ledger-figure font-medium text-strong tnum">
        {goal.uv.toLocaleString()}
      </span>
    </button>
  );
}
