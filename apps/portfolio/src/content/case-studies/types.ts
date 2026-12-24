import type { ProjectClip } from "@/content/home";

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type CodeSample = {
  file: string;
  lines: string[];
  wrong?: string;
};

export type NoteBlock =
  | { kind: "text"; text: string }
  | { kind: "points"; points: { lead: string; text: string }[] }
  | { kind: "steps"; steps: { name: string; note: string }[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "code"; sample: CodeSample }
  | { kind: "picture"; picture: Picture; caption: string }
  | { kind: "phones"; pictures: Picture[]; caption: string }
  | { kind: "clip"; clip: ProjectClip; caption: string }
  | { kind: "quote"; text: string; by: string };

export type CaseStudy = {
  slug: string;
  name: string;
  live: { label: string; href: string };
  source?: string;
  intro: string;
  facts: { label: string; value: string }[];
  sections: { title: string; blocks: NoteBlock[] }[];
  more?: { label: string; href: string };
  seo: {
    title: string;
    description: string;
    published: string;
    image: string;
    category: string;
    system: string;
  };
};
