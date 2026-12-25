"use client";

import { useRef, useState, type ReactNode } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import { Collapse } from "@zyncat/ui/collapse";
import { GlidePill, useGlide } from "@zyncat/ui/glide";
import { TabPanel, Tabs } from "@zyncat/ui/tabs";
import { BlankRows, Blanks } from "@/components/blank";
import type { RevenueSplit } from "@/lib/analyticsQuery";
import { cn } from "@/lib/utils";
import {
  FloatingTooltip,
  type FloatingTooltipHandle,
} from "./AnalyticsTooltip";
import { formatMoney } from "./chartFormat";
import { netRevenue, revenueParts } from "./revenue";
import { buildRankedItemTooltip } from "./tooltipBuilders";

const METRICS = {
  visitors: { label: "Visitors", format: (n: number) => n.toLocaleString() },
  revenue: { label: "Revenue", format: formatMoney },
};
type MetricId = keyof typeof METRICS;

const VISIBLE_ROWS = 7;

export interface RankedItem {
  name: string;
  icon?: ReactNode;
  values: Record<MetricId, number>;
  revenue: RevenueSplit;
  raw?: Record<string, unknown>;
  parts?: RankedItem[];
}

export function rankedMetrics(visitors: number, revenue: RevenueSplit) {
  return { values: { visitors, revenue: netRevenue(revenue) }, revenue };
}

export type LedgerTab = {
  value: string;
  label: string;
  control?: ReactNode;
} & ({ items: RankedItem[] } | { content: ReactNode });

export function Ledger({
  title,
  tabs,
  isEmpty,
  isLoading,
}: {
  title: string;
  tabs: LedgerTab[];
  isEmpty: boolean;
  isLoading: boolean;
}) {
  const [tab, setTab] = useState(tabs[0].value);
  const [dir, setDir] = useState<1 | -1>(1);
  const activeTab = tabs.find((t) => t.value === tab) ?? tabs[0];

  return (
    <section
      className={cn("min-w-0", isLoading && !isEmpty && "is-stale")}
      aria-label={title}
    >
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4">
        <h2 className="head text-title">{title}</h2>
        {activeTab.control}
      </div>
      <Tabs
        name={title}
        ariaLabel={title}
        items={tabs.map(({ value, label }) => ({ value, label }))}
        value={tab}
        onChange={(value, direction) => {
          setTab(value);
          setDir(direction);
        }}
      />
      {isLoading && isEmpty ? (
        <Blanks label={`Loading ${title.toLowerCase()}`} className="pt-9">
          <BlankRows rows={VISIBLE_ROWS} />
        </Blanks>
      ) : isEmpty ? (
        <NotLoaded />
      ) : (
        <TabPanel tab={tab} name={title} dir={dir}>
          {"items" in activeTab ? (
            <RankedList items={activeTab.items} />
          ) : (
            activeTab.content
          )}
        </TabPanel>
      )}
    </section>
  );
}

export function NotLoaded() {
  return (
    <p className="py-10 text-secondary">
      This part didn’t load. Refresh to try again.
    </p>
  );
}

const extent = (item: RankedItem, id: MetricId) =>
  id === "revenue" ? revenueParts(item.revenue).total : item.values.visitors;

function RankedList({ items }: { items: RankedItem[] }) {
  const [sortKey, setSortKey] = useState<MetricId>("visitors");
  const [showAll, setShowAll] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const tooltip = useRef<FloatingTooltipHandle>(null);
  const glide = useGlide(listRef);

  if (items.length === 0) {
    return <p className="py-10 text-secondary">Nothing here in this period.</p>;
  }

  const hasRevenue = items.some((item) => extent(item, "revenue") > 0);
  const columns: MetricId[] = hasRevenue
    ? ["revenue", "visitors"]
    : ["visitors"];
  const sorted = [...items].sort(
    (a, b) => b.values[sortKey] - a.values[sortKey],
  );
  const totalVisitors =
    items.reduce((sum, i) => sum + i.values.visitors, 0) || 1;
  const max = Math.max(1, ...items.map((item) => extent(item, sortKey)));

  const renderRow = (item: RankedItem, index: number) => (
    <RankedRow
      key={`${item.name}-${index}`}
      item={item}
      columns={columns}
      sortKey={sortKey}
      max={max}
      onEnter={(target, e) => {
        glide.enter(e.currentTarget);
        tooltip.current?.show(buildRankedItemTooltip(target, totalVisitors), e);
      }}
    />
  );

  return (
    <div
      ref={listRef}
      className="relative"
      onPointerLeave={() => {
        glide.leave();
        tooltip.current?.hide();
      }}
    >
      <GlidePill glide={glide} className="hover-pill" />
      <div className="flex h-9 items-center justify-end gap-3 px-2">
        {columns.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={sortKey === id}
            disabled={columns.length === 1}
            onClick={() => setSortKey(id)}
            className={cn(
              "ledger-figure text-micro",
              sortKey === id
                ? "text-strong"
                : "cursor-pointer text-muted hover:text-strong",
            )}
          >
            {METRICS[id].label}
          </button>
        ))}
      </div>
      {sorted.slice(0, VISIBLE_ROWS).map(renderRow)}
      {sorted.length > VISIBLE_ROWS && (
        <>
          <Collapse open={showAll}>
            {sorted.slice(VISIBLE_ROWS).map(renderRow)}
          </Collapse>
          <Button
            variant="ghost"
            size="sm"
            className="mt-2"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show fewer" : `Show all ${sorted.length}`}
          </Button>
        </>
      )}
      <FloatingTooltip ref={tooltip} />
    </div>
  );
}

function RankedRow({
  item,
  columns,
  sortKey,
  max,
  onEnter,
}: {
  item: RankedItem;
  columns: MetricId[];
  sortKey: MetricId;
  max: number;
  onEnter: (item: RankedItem, e: React.PointerEvent<HTMLElement>) => void;
}) {
  const [open, setOpen] = useState(false);
  const parts = item.parts ?? [];

  const cells = (row: RankedItem) => (
    <>
      <span className="flex min-w-0 flex-1 items-center gap-2.5">
        {row.icon}
        <span className="truncate">{row.name}</span>
        {row === item && parts.length > 0 && (
          <CaretDown
            size={14}
            className={cn(
              "shrink-0 text-muted transition-transform duration-base",
              open && "rotate-180",
            )}
          />
        )}
      </span>
      {columns.map((id) => (
        <span
          key={id}
          className={cn(
            "ledger-figure tnum",
            id === sortKey ? "font-medium text-strong" : "text-muted",
          )}
        >
          {id === "revenue" && extent(row, "revenue") === 0
            ? ""
            : METRICS[id].format(row.values[id])}
        </span>
      ))}
    </>
  );

  return (
    <>
      {parts.length > 0 ? (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          onPointerEnter={(e) => onEnter(item, e)}
          className="ledger-row w-full cursor-pointer text-left"
        >
          {cells(item)}
          <Meter item={item} sortKey={sortKey} max={max} />
        </button>
      ) : (
        <div className="ledger-row" onPointerEnter={(e) => onEnter(item, e)}>
          {cells(item)}
          <Meter item={item} sortKey={sortKey} max={max} />
        </div>
      )}
      {parts.length > 0 && (
        <Collapse open={open}>
          {parts.map((part) => (
            <div
              key={part.name}
              className="ledger-row pl-6 text-secondary"
              onPointerEnter={(e) => onEnter(part, e)}
            >
              {cells(part)}
            </div>
          ))}
        </Collapse>
      )}
    </>
  );
}

function Meter({
  item,
  sortKey,
  max,
}: {
  item: RankedItem;
  sortKey: MetricId;
  max: number;
}) {
  const { kept, total } = revenueParts(item.revenue);
  return (
    <span
      aria-hidden
      className="row-meter"
      style={{ transform: `scaleX(${extent(item, sortKey) / max})` }}
    >
      {sortKey === "visitors" ? (
        <span className="flex-1 bg-accent" />
      ) : (
        <>
          <span
            className="bg-(--chart-money)"
            style={{ width: `${total > 0 ? (kept / total) * 100 : 0}%` }}
          />
          <span className="flex-1 bg-(--chart-money) opacity-35" />
        </>
      )}
    </span>
  );
}
