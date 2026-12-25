"use client";

import { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { Avatar } from "@zyncat/ui/avatar";
import { Pagination } from "@zyncat/ui/pagination";
import { Table, type TableColumn } from "@zyncat/ui/table";
import type { JourneyVisitor } from "@/lib/analyticsTypes";
import { formatCountryName } from "@/lib/countryUtils";
import { useAnalyticsStore, JOURNEY_PAGE_SIZE } from "@/stores/analyticsStore";
import { formatMoney } from "../../shared/chartFormat";
import {
  activeReversals,
  reversalAmount,
  revenueParts,
  REVERSAL_LABEL,
} from "../../shared/revenue";
import { JourneyDots } from "./JourneyDots";
import { JourneyDrawer } from "./JourneyDrawer";
import {
  formatCalendarMoment,
  humanizeDuration,
  isAnonymous,
  sourceLabel,
  visitorLabel,
} from "./journeyFormat";

function VisitorCell({ visitor }: { visitor: JourneyVisitor }) {
  const label = visitorLabel(visitor);

  return (
    <div className="flex items-center gap-3 py-1.5">
      <Avatar
        name={isAnonymous(visitor) ? null : label}
        htmlProps={{ title: visitor.visitorId }}
      />
      <div className="min-w-0">
        <p className="truncate font-medium text-strong">{label}</p>
        <p className="truncate text-caption text-muted">
          {[
            visitor.countryName || formatCountryName(visitor.countryCode),
            visitor.osName,
            visitor.browserName,
            visitor.deviceType,
          ]
            .filter(Boolean)
            .join(", ")}
        </p>
      </div>
    </div>
  );
}

function SpentCell({ visitor }: { visitor: JourneyVisitor }) {
  const parts = revenueParts(visitor.revenue);
  if (parts.total <= 0) return <span className="text-muted">Nothing yet</span>;

  return (
    <>
      <p className="font-medium text-strong tnum">{formatMoney(parts.net)}</p>
      {activeReversals(parts).map((kind) => (
        <p key={kind} className="text-caption whitespace-nowrap text-muted">
          {formatMoney(reversalAmount(parts, kind))} {REVERSAL_LABEL[kind]}
        </p>
      ))}
    </>
  );
}

export function JourneyTab() {
  const {
    journey,
    loading,
    goal,
    search,
    skip,
    setSkip,
    fetchJourney,
    websiteId,
    period,
  } = useAnalyticsStore(
    useShallow((s) => ({
      journey: s.journey,
      loading: s.journeyLoading,
      goal: s.journeyGoal,
      search: s.journeySearch,
      skip: s.journeySkip,
      setSkip: s.setJourneySkip,
      fetchJourney: s.fetchJourney,
      websiteId: s.websiteId,
      period: s.period,
    })),
  );

  const [openVisitorId, setOpenVisitorId] = useState<string | null>(null);

  useEffect(() => {
    fetchJourney();
  }, [fetchJourney, websiteId, period, goal, search, skip]);

  const visitors = journey?.visitors ?? [];
  const openVisitor =
    visitors.find((v) => v.visitorId === openVisitorId) ?? null;

  const columns = useMemo<TableColumn<JourneyVisitor>[]>(
    () => [
      {
        key: "visitorId",
        label: "Visitor",
        grow: true,
        render: (v) => <VisitorCell visitor={v} />,
      },
      { key: "channel", label: "Source", hideBelow: "sm", render: sourceLabel },
      {
        key: "revenue",
        label: "Spent",
        render: (v) => <SpentCell visitor={v} />,
      },
      {
        key: "timeBeforeGoal",
        label: "Time to complete",
        hideBelow: "md",
        render: (v) =>
          v.timeBeforeGoal === null
            ? "Not yet"
            : humanizeDuration(v.timeBeforeGoal),
      },
      {
        key: "goalCompletedAt",
        label: goal === "all" ? "Last seen" : "Completed",
        hideBelow: "sm",
        render: (v) => (
          <div className="flex flex-col gap-1.5 whitespace-nowrap">
            {formatCalendarMoment(v.goalCompletedAt ?? v.lastSeenAt)}
            <JourneyDots entries={v.completeJourney} />
          </div>
        ),
      },
    ],
    [goal],
  );

  const total = journey?.pagination.totalCount ?? 0;
  const from = visitors.length === 0 ? 0 : skip + 1;
  const to = skip + visitors.length;

  return (
    <div className="pt-4">
      <Table<JourneyVisitor>
        ariaLabel="Visitor journeys"
        columns={columns}
        rows={visitors}
        rowKey="visitorId"
        loading={loading}
        onRowClick={(v) => setOpenVisitorId(v.visitorId)}
        empty={
          search
            ? `Nobody matches “${search}”.`
            : "Nobody reached this goal in this period."
        }
        footer={
          total > JOURNEY_PAGE_SIZE ? (
            <Pagination
              ariaLabel="Visitors"
              range={[from, to]}
              total={total}
              hasPrev={skip > 0}
              hasNext={journey?.pagination.hasMore ?? false}
              loading={loading}
              onPrev={() => setSkip(Math.max(0, skip - JOURNEY_PAGE_SIZE))}
              onNext={() => setSkip(skip + JOURNEY_PAGE_SIZE)}
            />
          ) : undefined
        }
      />
      <JourneyDrawer
        visitor={openVisitor}
        onClose={() => setOpenVisitorId(null)}
      />
    </div>
  );
}
