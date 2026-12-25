import { CASE_STUDIES } from "@/content/case-studies";
import { lastModifiedFor } from "@/content/page-updates";
import { SYMPTOMS } from "@/content/services";
import { SITE_URL } from "@/lib/identity";
import type { Post } from "@/lib/posts";

interface Entry {
  path: string;
  updated?: number;
  frequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  images?: string[];
}

const LEGAL_PATHS = ["/privacy", "/terms", "/refund-policy"];

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const entriesOf = (posts: Post[]): Entry[] => [
  {
    path: "",
    frequency: "weekly",
    priority: 1,
    images: ["/headshot.webp", "/og.jpg"],
  },
  {
    path: "/blog",
    updated: posts.length
      ? Math.max(...posts.map((post) => post.updatedAt))
      : undefined,
    frequency: "daily",
    priority: 0.9,
  },
  { path: "/services", frequency: "monthly", priority: 0.9 },
  ...SYMPTOMS.map(({ slug }): Entry => ({
    path: `/services/${slug}`,
    frequency: "monthly",
    priority: 0.8,
  })),
  ...CASE_STUDIES.map(({ slug, seo }): Entry => ({
    path: `/projects/${slug}`,
    frequency: "monthly",
    priority: 0.8,
    images: [seo.image],
  })),
  {
    path: "/engineering/phase",
    frequency: "monthly",
    priority: 0.6,
    images: ["/engineering/phase/og.jpg"],
  },
  ...LEGAL_PATHS.map((path): Entry => ({
    path,
    frequency: "yearly",
    priority: 0.3,
  })),
  ...posts.map((post): Entry => ({
    path: post.path,
    updated: post.updatedAt,
    frequency: "monthly",
    priority: 0.8,
    images: post.cover ? [post.cover] : [],
  })),
];

const writeEntry = ({ path, updated, frequency, priority, images }: Entry) => {
  const modified = updated ?? lastModifiedFor(path || "/");
  return [
    "<url>",
    `<loc>${escapeXml(SITE_URL + path)}</loc>`,
    ...(images ?? []).map(
      (image) =>
        `<image:image><image:loc>${escapeXml(new URL(image, SITE_URL).href)}</image:loc></image:image>`,
    ),
    modified ? `<lastmod>${new Date(modified).toISOString()}</lastmod>` : "",
    `<changefreq>${frequency}</changefreq>`,
    `<priority>${priority}</priority>`,
    "</url>",
  ].join("");
};

export const sitemapOf = (posts: Post[]) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entriesOf(posts).map(writeEntry),
    "</urlset>",
  ].join("\n");
