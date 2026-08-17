import type { DocContent } from "@open-notion/serializers";

export interface Neighbour {
  slug: string;
  title: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  dek: string;
  excerpt: string;
  tags: string[];
  kind: string;
  date: string;
  updatedAtIso: string;
  readTime: number;
  featuredAt: number | null;
  publishedAt: number;
  updatedAt: number;
  coverImageUrl: string;
}

export type Post = PostMeta & {
  body: DocContent;
  prev: Neighbour | null;
  next: Neighbour | null;
};

const KIND_LABELS: Record<string, string> = {
  essay: "essay",
  "deep-dive": "deep dive",
  "war-story": "war story",
  "case-study": "case study",
  notes: "notes",
};

export function kindLabel(kind: string): string {
  return KIND_LABELS[kind] ?? kind.replace(/-/g, " ");
}

export const KIND_LABEL = KIND_LABELS;

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
