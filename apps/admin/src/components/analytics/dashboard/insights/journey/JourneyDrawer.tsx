"use client";

import { useState } from "react";
import { X } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import { Sheet } from "@zyncat/ui/sheet";
import type { JourneyVisitor } from "@/lib/analyticsTypes";
import { formatMoney } from "../../shared/chartFormat";
import {
  activeReversals,
  reversalAmount,
  revenueParts,
  REVERSAL_LABEL,
} from "../../shared/revenue";
import { ActivityCalendar } from "./ActivityCalendar";
import { JourneyTimeline } from "./JourneyTimeline";
import { humanizeDuration, sourceLabel, visitorLabel } from "./journeyFormat";

export function JourneyDrawer({
  visitor,
  onClose,
}: {
  visitor: JourneyVisitor | null;
  onClose: () => void;
}) {
  const [shown, setShown] = useState(visitor);
  if (visitor && visitor !== shown) setShown(visitor);

  return (
    <Sheet
      side="right"
      open={visitor !== null}
      onOpenChange={(open) => !open && onClose()}
    >
      {shown && (
        <div
          role="dialog"
          aria-label={`Journey of ${visitorLabel(shown)}`}
          className="sheet"
        >
          <JourneyProfile visitor={shown} onClose={onClose} />
          <JourneyTimeline
            key={shown.visitorId}
            entries={shown.completeJourney}
            isTruncated={shown.truncated}
          />
        </div>
      )}
    </Sheet>
  );
}

function JourneyProfile({
  visitor,
  onClose,
}: {
  visitor: JourneyVisitor;
  onClose: () => void;
}) {
  const parts = revenueParts(visitor.revenue);
  const reversals = activeReversals(parts);
  const metadata = Object.entries(visitor.profileMetadata).filter(
    ([, value]) => value !== "" && value != null,
  );
  const place = [visitor.cityName, visitor.countryName]
    .filter(Boolean)
    .join(", ");

  return (
    <>
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate head text-title-lg">
            {visitorLabel(visitor)}
          </h2>
          {visitor.customerName && visitor.customerEmail && (
            <p className="truncate text-secondary">{visitor.customerEmail}</p>
          )}
        </div>
        <Button variant="ghost" iconOnly aria-label="Close" onClick={onClose}>
          <X />
        </Button>
      </header>

      <dl className="grid grid-cols-3 gap-4 py-6">
        <Figure
          label={reversals.length > 0 ? "Net spend" : "Spent"}
          value={formatMoney(parts.net)}
        />
        <Figure label="Pageviews" value={visitor.pageviews.toLocaleString()} />
        <Figure
          label="Took"
          value={
            visitor.timeBeforeGoal === null
              ? "Not yet"
              : humanizeDuration(visitor.timeBeforeGoal)
          }
        />
      </dl>

      <dl className="border-t border-subtle">
        <Fact label="From" value={place || "Unknown"} />
        <Fact label="Came by" value={sourceLabel(visitor)} />
        <Fact
          label="Device"
          value={`${visitor.browserName} on ${visitor.osName}, ${visitor.deviceType} ${visitor.viewport.width}×${visitor.viewport.height}`}
        />
        {reversals.length > 0 && (
          <Fact
            label="Charged"
            value={[
              formatMoney(parts.gross),
              ...reversals.map(
                (kind) =>
                  `${formatMoney(reversalAmount(parts, kind))} ${REVERSAL_LABEL[kind]}`,
              ),
            ].join(", ")}
          />
        )}
        {metadata.map(([key, value]) => (
          <Fact key={key} label={key} value={String(value)} />
        ))}
        <Fact label="Summary" value="Coming soon" />
      </dl>

      <h3 className="pt-8 pb-4 head text-heading">Active days</h3>
      <ActivityCalendar entries={visitor.completeJourney} />
    </>
  );
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col">
      <dt className="text-caption text-secondary">{label}</dt>
      <dd className="head text-heading break-words md:text-title">{value}</dd>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-h-11 items-center gap-4 border-b border-subtle py-2">
      <dt className="w-28 shrink-0 truncate text-secondary">{label}</dt>
      <dd className="min-w-0 break-words text-strong">{value}</dd>
    </div>
  );
}
