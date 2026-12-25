"use client";

import { useState } from "react";
import { ArrowsDownUp, CaretDown, Check, Copy } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import { Collapse } from "@zyncat/ui/collapse";
import type { JourneyEntry } from "@/lib/analyticsTypes";
import { cn } from "@/lib/utils";
import { formatMoney } from "../../shared/chartFormat";
import type { ReversalKind } from "../../shared/revenue";
import { formatClock, formatDayHeading } from "./journeyFormat";
import { dotStyle, reversalKindOf } from "./journeyEntryStyle";

const TIMELINE_WINDOW = 14;
const COPIED_MS = 1600;

const REVERSAL_VERB: Record<ReversalKind, string> = {
  refund: "Refunded",
  dispute: "Charged back",
};

function paymentVerb(entry: JourneyEntry): string {
  const reversal = reversalKindOf(entry);
  if (reversal) return REVERSAL_VERB[reversal];
  return entry.eventType === "payment" && entry.data.kind === "dispute"
    ? "Dispute reversed"
    : "Paid";
}

function describe(entry: JourneyEntry): [verb: string, subject: string] {
  switch (entry.eventType) {
    case "referral":
      return ["Came from", entry.data.domainName || entry.data.channel];
    case "pageview":
      return [
        "Read",
        entry.data.count > 1
          ? `${entry.data.path} ${entry.data.count} times`
          : entry.data.path,
      ];
    case "custom":
      return ["Did", entry.data.eventName];
    case "payment":
      return [paymentVerb(entry), formatMoney(Math.abs(entry.data.amount))];
  }
}

function parametersOf(entry: JourneyEntry): [string, string][] {
  if (entry.eventType === "custom")
    return Object.entries(entry.data.metadata).map(([key, value]) => [
      key,
      typeof value === "object" ? JSON.stringify(value) : String(value),
    ]);
  if (entry.eventType === "referral")
    return entry.data.trackingParams.map((p) => [p.type, p.value]);
  return [];
}

function TimelineRow({ entry }: { entry: JourneyEntry }) {
  const [expanded, setExpanded] = useState(false);
  const [verb, subject] = describe(entry);
  const parameters = parametersOf(entry);

  return (
    <li className="border-b border-subtle">
      <div className="flex min-h-11 items-center gap-3 py-2">
        <span
          className="size-2.5 shrink-0 rounded-full"
          style={dotStyle(entry)}
        />
        <p className="min-w-0 flex-1 break-words text-secondary">
          {verb} <span className="font-medium text-strong">{subject}</span>
        </p>
        {parameters.length > 0 && (
          <Button
            variant="ghost"
            size="xs"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {parameters.length === 1
              ? "1 detail"
              : `${parameters.length} details`}
            <CaretDown
              size={12}
              className={cn(
                "transition-transform duration-base",
                expanded && "rotate-180",
              )}
            />
          </Button>
        )}
        <time className="shrink-0 text-caption text-muted tnum">
          {formatClock(entry.timestamp)}
        </time>
      </div>
      {parameters.length > 0 && (
        <Collapse open={expanded}>
          <dl className="pb-3 pl-5.5 text-caption">
            {parameters.map(([key, value]) => (
              <div key={key} className="flex gap-4 py-1">
                <dt className="w-32 shrink-0 truncate text-secondary">{key}</dt>
                <dd className="min-w-0 break-words text-strong">{value}</dd>
              </div>
            ))}
          </dl>
        </Collapse>
      )}
    </li>
  );
}

const timelineToText = (entries: JourneyEntry[]) =>
  entries
    .map(
      (entry) =>
        `${new Date(entry.timestamp).toISOString()}\t${describe(entry).join(" ")}`,
    )
    .join("\n");

export function JourneyTimeline({
  entries,
  isTruncated,
}: {
  entries: JourneyEntry[];
  isTruncated: boolean;
}) {
  const [oldestFirst, setOldestFirst] = useState(true);
  const [visibleCount, setVisibleCount] = useState(TIMELINE_WINDOW);
  const [copied, setCopied] = useState(false);

  const ordered = oldestFirst ? entries : [...entries].reverse();
  const visible = ordered.slice(0, visibleCount);
  const remaining = ordered.length - visible.length;

  const copy = async () => {
    await navigator.clipboard.writeText(timelineToText(ordered));
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <section aria-label="Timeline" className="pt-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="head text-heading">Timeline</h3>
        <div className="flex">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOldestFirst(!oldestFirst)}
          >
            <ArrowsDownUp />
            {oldestFirst ? "Oldest first" : "Newest first"}
          </Button>
          <Button variant="ghost" size="sm" onClick={copy}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </div>
      {isTruncated && (
        <p className="text-caption text-secondary">
          Only the most recent events are here.
        </p>
      )}
      <ol>
        {visible.map((entry, index) => {
          const day = formatDayHeading(entry.timestamp);
          const isNewDay =
            index === 0 ||
            day !== formatDayHeading(visible[index - 1].timestamp);

          return [
            isNewDay && (
              <li
                key={`day-${entry.timestamp}`}
                className="pt-6 pb-1 text-caption text-secondary"
              >
                {day}
              </li>
            ),
            <TimelineRow key={`${entry.timestamp}-${index}`} entry={entry} />,
          ];
        })}
      </ol>
      {remaining > 0 && (
        <Button
          variant="secondary"
          size="sm"
          className="mt-4"
          onClick={() => setVisibleCount((count) => count + TIMELINE_WINDOW)}
        >
          Show {Math.min(remaining, TIMELINE_WINDOW)} more of {remaining}
        </Button>
      )}
    </section>
  );
}
