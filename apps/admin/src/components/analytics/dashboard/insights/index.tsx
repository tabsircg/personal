"use client";

import { useEffect, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { TabPanel, Tabs } from "@zyncat/ui/tabs";
import { TextField } from "@zyncat/ui/text-field";
import { Blank, BlankRows, Blanks } from "@/components/blank";
import { cn } from "@/lib/utils";
import { useAnalyticsStore } from "@/stores/analyticsStore";
import { FunnelTab } from "./funnel";
import { GoalsTab } from "./GoalsTab";
import { JourneyTab } from "./journey";
import { GoalPicker } from "./journey/GoalPicker";

const TITLE = "What they do";

const TABS = [
  { value: "goal", label: "Goals" },
  { value: "funnel", label: "Funnels" },
  { value: "journey", label: "Journeys" },
];

const SEARCH_DEBOUNCE_MS = 350;

export function InsightsCard() {
  const isLoading = useAnalyticsStore((s) => s.goalsLoading);
  const hasGoals = useAnalyticsStore((s) => s.goals !== null);
  const [tab, setTab] = useState("goal");
  const [dir, setDir] = useState<1 | -1>(1);
  const [goalQuery, setGoalQuery] = useState("");

  return (
    <section
      aria-label={TITLE}
      className={cn(isLoading && hasGoals && "is-stale")}
    >
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-3 pb-2">
        <h2 className="head text-title">{TITLE}</h2>
        <div className="flex flex-wrap items-center gap-2">
          {tab === "goal" && (
            <SearchField
              label="Search goals"
              value={goalQuery}
              onChange={setGoalQuery}
            />
          )}
          {tab === "journey" && (
            <>
              <GoalPicker />
              <JourneySearch />
            </>
          )}
        </div>
      </div>
      <Tabs
        name="insights"
        ariaLabel={TITLE}
        items={TABS}
        value={tab}
        onChange={(value, direction) => {
          setTab(value);
          setDir(direction);
        }}
      />
      {isLoading && !hasGoals ? (
        <Blanks
          label="Loading goals"
          className="grid gap-8 pt-6 lg:grid-cols-3"
        >
          <div className="h-72 md:h-96 lg:col-span-2">
            <Blank box h="100%" />
          </div>
          <div>
            <BlankRows rows={7} />
          </div>
        </Blanks>
      ) : (
        <TabPanel tab={tab} name="insights" dir={dir}>
          {tab === "goal" && <GoalsTab query={goalQuery} />}
          {tab === "funnel" && <FunnelTab />}
          {tab === "journey" && <JourneyTab />}
        </TabPanel>
      )}
    </section>
  );
}

function JourneySearch() {
  const setJourneySearch = useAnalyticsStore((s) => s.setJourneySearch);
  const [query, setQuery] = useState(
    () => useAnalyticsStore.getState().journeySearch,
  );

  useEffect(() => {
    const id = setTimeout(() => {
      if (query !== useAnalyticsStore.getState().journeySearch)
        setJourneySearch(query);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [query, setJourneySearch]);

  return (
    <SearchField label="Search customers" value={query} onChange={setQuery} />
  );
}

function SearchField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <TextField
      type="search"
      size="sm"
      className="w-52"
      placeholder={label}
      leadingIcon={<MagnifyingGlass />}
      clearable
      value={value}
      onChange={(e) => onChange(e.target.value)}
      htmlProps={{ "aria-label": label }}
    />
  );
}
