export type Figure = {
  src: string;
  alt: string;
  cap: string;
  w: number;
  h: number;
};

export type Block =
  | { k: "prose"; text: string }
  | { k: "figure"; fig: Figure; ratio?: string }
  | { k: "figures"; items: Figure[] }
  | {
      k: "decisions";
      rows: Array<{ choice: string; against: string; why: string }>;
    }
  | {
      k: "matrix";
      caption: string;
      head: [string, string, string];
      rows: Array<{ need: string; cells: [string, string] }>;
    }
  | { k: "flow"; label: string; steps: Array<{ name: string; note: string }> }
  | { k: "specs"; rows: Array<{ label: string; value: string }> }
  | {
      k: "quote";
      text: string;
      who: string;
      role: string;
      portrait?: { src: string; alt: string };
    };

export type Chapter = {
  id: string;
  title: string;
  kicker: string;
  blocks: Block[];
};

export type Stat = {
  n: number;
  dec?: number;
  prefix?: string;
  unit?: string;
  label: string;
};

export type BandChart = {
  headline: Stat;
  series: number[];
  ticks: string[];
  ariaLabel: string;
};

export type Band = {
  title: string;
  stats: Stat[];
  chart?: BandChart;
};

export type CaseStudy = {
  slug: string;
  wordmark: { a: string; b: string };
  srTitle: string;
  dek: string;
  client: {
    name: string;
    note: string;
    monogram: string;
    photo?: { src: string; alt: string };
  };
  facts: Array<{ label: string; value: string }>;
  band?: Band;
  chapters: Chapter[];
  next: { kicker: string; name: string; note: string; href: string };
  cta: { kicker: string; name: string; note: string; href: string };
  writeUp?: { label: string; href: string };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    published: string;
    image: string;
    imageAlt: string;
    app?: {
      name: string;
      url: string;
      category: string;
      description: string;
    };
  };
};
