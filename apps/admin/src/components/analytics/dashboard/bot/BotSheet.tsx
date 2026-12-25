"use client";

import { useEffect, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@zyncat/ui/button";
import { Sheet } from "@zyncat/ui/sheet";
import { TextField } from "@zyncat/ui/text-field";
import { BlankRows, Blanks } from "@/components/blank";
import type { BotMetric, BotPagesResponse } from "@/lib/analyticsTypes";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { PERIOD_LABEL } from "../shared/chartFormat";
import { categoryMeta, resolveBot } from "./botRegistry";

export function BotSheet({
  bot,
  onClose,
}: {
  bot: BotMetric | null;
  onClose: () => void;
}) {
  const [shown, setShown] = useState(bot);
  if (bot && bot !== shown) setShown(bot);

  return (
    <Sheet
      side="right"
      open={bot !== null}
      onOpenChange={(open) => !open && onClose()}
    >
      {shown && <BotPages key={shown.name} bot={shown} onClose={onClose} />}
    </Sheet>
  );
}

function BotPages({ bot, onClose }: { bot: BotMetric; onClose: () => void }) {
  const { fetchBotPages, period } = useAnalyticsStore(
    useShallow((s) => ({ fetchBotPages: s.fetchBotPages, period: s.period })),
  );
  const [data, setData] = useState<BotPagesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchBotPages(bot.name).then((res) => {
      if (cancelled) return;
      setData(res);
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [bot.name, fetchBotPages]);

  const { label } = resolveBot(bot.name);
  const pages = (data?.pages ?? []).filter((page) =>
    page.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div role="dialog" aria-label={`Pages ${label} read`} className="sheet">
      <header className="flex items-start justify-between gap-4 pb-6">
        <div className="min-w-0">
          <h2 className="truncate head text-title-lg">{label}</h2>
          <p className="text-secondary">
            {(data?.total ?? bot.count).toLocaleString()} visits,{" "}
            {(PERIOD_LABEL[period] ?? period).toLowerCase()}.{" "}
            {categoryMeta(bot.category).label}.
          </p>
        </div>
        <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
          <X />
        </Button>
      </header>
      <TextField
        type="search"
        placeholder="Search pages"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        leadingIcon={<MagnifyingGlass />}
        clearable
        htmlProps={{ "aria-label": "Search pages" }}
      />
      {isLoading ? (
        <Blanks label="Loading pages" className="pt-3">
          <BlankRows rows={8} />
        </Blanks>
      ) : pages.length === 0 ? (
        <p className="py-6 text-secondary">
          {data
            ? "No page matches."
            : "The pages didn’t load. Close and retry."}
        </p>
      ) : (
        <ul className="pt-3">
          {pages.map((page) => (
            <li key={page.name} className="ledger-row">
              <span className="min-w-0 flex-1 truncate">{page.name}</span>
              <span className="ledger-figure font-medium text-strong tnum">
                {page.count.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
