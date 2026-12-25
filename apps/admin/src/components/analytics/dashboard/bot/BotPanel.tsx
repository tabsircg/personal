"use client";

import { useRef, useState } from "react";
import { Robot } from "@phosphor-icons/react";
import { useShallow } from "zustand/react/shallow";
import { GlidePill, useGlide } from "@zyncat/ui/glide";
import { Tabs } from "@zyncat/ui/tabs";
import type { BotCategory } from "@tabsircg/schemas/analytics";
import { Blank, BlankRows, Blanks } from "@/components/blank";
import { Favicon } from "@/components/ui/favicon";
import type { BotMetric } from "@/lib/analyticsTypes";
import { cn } from "@/lib/utils";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { NotLoaded } from "../shared/Ledger";
import { BotChart } from "./BotChart";
import { BotSheet } from "./BotSheet";
import { categoryMeta, resolveBot } from "./botRegistry";

const TITLE = "Machines reading you";

export function BotPanel() {
  const { bots, isLoading, granularity } = useAnalyticsStore(
    useShallow((s) => ({
      bots: s.bots,
      isLoading: s.botsLoading,
      granularity: s.granularity,
    })),
  );
  const [picked, setPicked] = useState<BotCategory | null>(null);

  if (!bots && isLoading) {
    return (
      <section aria-label={TITLE}>
        <h2 className="pb-4 head text-title">{TITLE}</h2>
        <Blanks label="Loading bots" className="grid gap-8 lg:grid-cols-3">
          <div className="h-72 md:h-96 lg:col-span-2">
            <Blank box h="100%" />
          </div>
          <div>
            <BlankRows rows={7} />
          </div>
        </Blanks>
      </section>
    );
  }

  const categories = [...(bots?.categories ?? [])].sort(
    (a, b) => b.count - a.count,
  );
  const active = categories.find((c) => c.category === picked) ?? categories[0];

  return (
    <section aria-label={TITLE} className={cn(isLoading && "is-stale")}>
      <h2 className="pb-4 head text-title">{TITLE}</h2>
      {active ? (
        <>
          <div className="scroll-x">
            <Tabs
              variant="pill"
              name="bots"
              ariaLabel="Kind of bot"
              value={active.category}
              onChange={(value) =>
                setPicked(
                  categories.find((c) => c.category === value)?.category ??
                    null,
                )
              }
              items={categories.map(({ category, count }) => ({
                value: category,
                label: categoryMeta(category).label,
                count: count.toLocaleString(),
              }))}
            />
          </div>
          <div className="grid gap-8 pt-6 lg:grid-cols-3">
            <BotChart
              data={bots.timeseries}
              category={active.category}
              granularity={granularity}
            />
            <BotList
              bots={bots.bots.filter((b) => b.category === active.category)}
            />
          </div>
        </>
      ) : !bots ? (
        <NotLoaded />
      ) : (
        <p className="text-secondary">No bots came by in this period.</p>
      )}
    </section>
  );
}

function BotList({ bots }: { bots: BotMetric[] }) {
  const [selected, setSelected] = useState<BotMetric | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const glide = useGlide(listRef);

  return (
    <div
      ref={listRef}
      onPointerLeave={glide.leave}
      className="relative max-h-96 overflow-y-auto"
    >
      <GlidePill glide={glide} className="hover-pill" />
      {bots.map((bot) => {
        const { label, domain } = resolveBot(bot.name);
        return (
          <button
            key={bot.name}
            type="button"
            onClick={() => setSelected(bot)}
            onPointerEnter={(e) => glide.enter(e.currentTarget)}
            className="ledger-row w-full cursor-pointer text-left"
          >
            {domain ? (
              <Favicon source={domain} />
            ) : (
              <Robot size={16} className="text-muted" />
            )}
            <span className="min-w-0 flex-1 truncate">{label}</span>
            <span className="ledger-figure font-medium text-strong tnum">
              {bot.count.toLocaleString()}
            </span>
          </button>
        );
      })}
      <BotSheet bot={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
