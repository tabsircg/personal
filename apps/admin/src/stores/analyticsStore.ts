import { create } from "zustand";
import type {
  OverviewMetrics,
  TimeseriesPoint,
  SourceMetric,
  ChannelMetric,
  PageMetric,
  EntryPageMetric,
  LocationMetric,
  SystemMetric,
  ExitLinkMetric,
  HostnameMetric,
  CampaignsResponse,
  Period,
  Granularity,
  BotsResponse,
  BotPagesResponse,
  GoalsResponse,
  FunnelsListResponse,
  FunnelDetailResponse,
  FunnelDefinition,
  JourneyResponse,
} from "@/lib/analyticsTypes";

interface MainData {
  current: OverviewMetrics;
  previous: OverviewMetrics;
  timeseries: TimeseriesPoint[];
}

interface SourcesData {
  referrers: SourceMetric[];
  channels: ChannelMetric[];
  campaigns: CampaignsResponse;
}

interface PagesData {
  pages: PageMetric[];
  entryPages: EntryPageMetric[];
  hostnames: HostnameMetric[];
  exitLinks: ExitLinkMetric[];
}

interface LocationsData {
  countries: LocationMetric[];
  regions: LocationMetric[];
  cities: LocationMetric[];
}

interface SystemData {
  browsers: SystemMetric[];
  os: SystemMetric[];
  devices: SystemMetric[];
}

interface AnalyticsState {
  websiteId: string | null;
  period: Period;
  granularity: Granularity;

  main: MainData | null;
  mainLoading: boolean;

  sources: SourcesData | null;
  sourcesLoading: boolean;

  pages: PagesData | null;
  pagesLoading: boolean;

  locations: LocationsData | null;
  locationsLoading: boolean;

  system: SystemData | null;
  systemLoading: boolean;

  bots: BotsResponse | null;
  botsLoading: boolean;

  goals: GoalsResponse | null;
  goalsLoading: boolean;

  funnels: FunnelDefinition[] | null;
  funnelsLoading: boolean;
  activeFunnelId: string | null;
  funnel: FunnelDetailResponse | null;
  funnelLoading: boolean;

  journey: JourneyResponse | null;
  journeyLoading: boolean;
  journeyGoal: string;
  journeySearch: string;
  journeySkip: number;
  journeyKey: string | null;

  setPeriod: (period: Period) => void;
  setGranularity: (granularity: Granularity) => void;
  fetchAll: (websiteId: string, period: Period) => void;
  fetchBotPages: (name: string) => Promise<BotPagesResponse | null>;
  setActiveFunnel: (id: string) => void;
  reloadFunnels: (selectId?: string) => void;
  setJourneyGoal: (goal: string) => void;
  setJourneySearch: (search: string) => void;
  setJourneySkip: (skip: number) => void;
  fetchJourney: () => void;
  refresh: () => void;
}

export const JOURNEY_PAGE_SIZE = 10;
export const JOURNEY_EVERY_VISITOR = "all";

function granularityForPeriod(period: Period): Granularity {
  switch (period) {
    case "today":
    case "yesterday":
      return "hourly";
    case "last90d":
      return "weekly";
    default:
      return "daily";
  }
}

async function fetchEndpoint<T>(
  path: string,
  websiteId: string,
  period: Period,
  extra?: Record<string, string>,
): Promise<T | null> {
  const params = new URLSearchParams({ websiteId, period, ...extra });
  try {
    const res = await fetch(`/api/analytics/${path}?${params}`);
    if (!res.ok) return null;
    const json = await res.json();
    return json.status === "success" ? json.data : null;
  } catch {
    return null;
  }
}

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  websiteId: null,
  period: "last7d",
  granularity: "daily",

  main: null,
  mainLoading: true,

  sources: null,
  sourcesLoading: true,

  pages: null,
  pagesLoading: true,

  locations: null,
  locationsLoading: true,

  system: null,
  systemLoading: true,

  bots: null,
  botsLoading: true,

  goals: null,
  goalsLoading: true,

  funnels: null,
  funnelsLoading: false,
  activeFunnelId: null,
  funnel: null,
  funnelLoading: false,

  journey: null,
  journeyLoading: true,
  journeyGoal: "payment",
  journeySearch: "",
  journeySkip: 0,
  journeyKey: null,

  setPeriod: (period) => {
    set({ period, granularity: granularityForPeriod(period) });
    const { websiteId } = get();
    if (websiteId) get().fetchAll(websiteId, period);
  },

  setGranularity: (granularity) => {
    set({ granularity });
    const { websiteId, period } = get();
    if (websiteId) {
      set({ mainLoading: true });
      fetchEndpoint<MainData>("main", websiteId, period, { granularity }).then(
        (main) => set({ main, mainLoading: false }),
      );
    }
  },

  refresh: () => {
    const { websiteId, period } = get();
    set({ journeyKey: null });
    if (websiteId) get().fetchAll(websiteId, period);
  },

  fetchBotPages: (name) => {
    const { websiteId, period } = get();
    if (!websiteId) return Promise.resolve(null);
    return fetchEndpoint<BotPagesResponse>("bots/pages", websiteId, period, {
      bot: name,
    });
  },

  setActiveFunnel: (id) => {
    const { websiteId, period } = get();
    if (!websiteId) return;
    set({ activeFunnelId: id, funnelLoading: true });
    fetchEndpoint<FunnelDetailResponse>("funnel", websiteId, period, {
      funnelId: id,
    }).then((funnel) => set({ funnel, funnelLoading: false }));
  },

  reloadFunnels: (selectId) => {
    const { websiteId, period } = get();
    if (!websiteId) return;
    set({ funnelsLoading: true });
    fetchEndpoint<FunnelsListResponse>("funnels", websiteId, period).then(
      (res) => {
        const funnels = res?.funnels ?? [];
        const preferred = selectId ?? get().activeFunnelId;
        const activeFunnelId =
          preferred && funnels.some((f) => f.id === preferred)
            ? preferred
            : (funnels[0]?.id ?? null);
        set({ funnels, activeFunnelId, funnelsLoading: false });
        if (activeFunnelId) get().setActiveFunnel(activeFunnelId);
        else set({ funnel: null, funnelLoading: false });
      },
    );
  },

  setJourneyGoal: (goal) => set({ journeyGoal: goal, journeySkip: 0 }),

  setJourneySearch: (search) => set({ journeySearch: search, journeySkip: 0 }),

  setJourneySkip: (skip) => set({ journeySkip: skip }),

  fetchJourney: () => {
    const { websiteId, period, journeyGoal, journeySearch, journeySkip } =
      get();
    if (!websiteId) return;

    const key = [
      websiteId,
      period,
      journeyGoal,
      journeySearch,
      journeySkip,
    ].join("\u0000");
    if (key === get().journeyKey) return;

    set({ journeyLoading: true, journeyKey: key });
    fetchEndpoint<JourneyResponse>("journey", websiteId, period, {
      goal: journeyGoal,
      search: journeySearch,
      skip: String(journeySkip),
      limit: String(JOURNEY_PAGE_SIZE),
    }).then((journey) => {
      if (get().journeyKey !== key) return;
      set({ journey, journeyLoading: false });
    });
  },

  fetchAll: (websiteId, period) => {
    const state = get();
    const same = state.websiteId === websiteId && state.period === period;

    set({ websiteId, period });
    if (state.websiteId !== websiteId)
      set({
        main: null,
        sources: null,
        pages: null,
        locations: null,
        system: null,
        bots: null,
        goals: null,
        funnels: null,
        activeFunnelId: null,
        funnel: null,
        journey: null,
      });
    if (!same) set({ journeySkip: 0, journeyKey: null });

    const granularity = state.granularity;

    if (!same || !state.mainLoading) {
      set({ mainLoading: true });
      fetchEndpoint<MainData>("main", websiteId, period, { granularity }).then(
        (main) => set({ main, mainLoading: false }),
      );
    }

    if (!same || !state.sourcesLoading) {
      set({ sourcesLoading: true });
      fetchEndpoint<SourcesData>("sources", websiteId, period).then((sources) =>
        set({ sources, sourcesLoading: false }),
      );
    }

    if (!same || !state.pagesLoading) {
      set({ pagesLoading: true });
      fetchEndpoint<PagesData>("pages", websiteId, period).then((pages) =>
        set({ pages, pagesLoading: false }),
      );
    }

    if (!same || !state.locationsLoading) {
      set({ locationsLoading: true });
      fetchEndpoint<LocationsData>("locations", websiteId, period).then(
        (locations) => set({ locations, locationsLoading: false }),
      );
    }

    if (!same || !state.systemLoading) {
      set({ systemLoading: true });
      fetchEndpoint<SystemData>("system", websiteId, period).then((system) =>
        set({ system, systemLoading: false }),
      );
    }

    if (!same || !state.botsLoading) {
      set({ botsLoading: true });
      fetchEndpoint<BotsResponse>("bots", websiteId, period, {
        granularity,
      }).then((bots) => set({ bots, botsLoading: false }));
    }

    if (!same || !state.goalsLoading) {
      set({ goalsLoading: true });
      Promise.all([
        fetchEndpoint<GoalsResponse>("goals", websiteId, period, {
          granularity,
        }),
        fetchEndpoint<FunnelsListResponse>("funnels", websiteId, period),
      ]).then(([goals, res]) => {
        const funnels = res?.funnels ?? [];
        const current = get().activeFunnelId;
        const activeFunnelId =
          current && funnels.some((f) => f.id === current)
            ? current
            : (funnels[0]?.id ?? null);
        set({ goals, funnels, activeFunnelId, goalsLoading: false });
        if (activeFunnelId) get().setActiveFunnel(activeFunnelId);
        else set({ funnel: null, funnelLoading: false });
      });
    }
  },
}));
