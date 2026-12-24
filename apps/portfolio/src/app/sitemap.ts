import { MetadataRoute } from "next";
import { getBlogNav } from "@/lib/posts";
import { SITE_URL } from "@/lib/identity";
import { CASE_STUDIES } from "@/content/case-studies";
import { SYMPTOMS } from "@/content/services";
import { lastModifiedFor } from "@/content/page-updates";

const HOMEPAGE_IMAGES = [`${SITE_URL}/headshot.webp`, `${SITE_URL}/og.jpg`];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getBlogNav();

  const blogTimestamps = blogs
    .map((blog) => new Date(blog.updatedAt ?? blog.publishedAt).getTime())
    .filter((time) => Number.isFinite(time));

  const newestBlog = blogTimestamps.length
    ? { lastModified: new Date(Math.max(...blogTimestamps)) }
    : {};

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      ...lastModifiedFor("/"),
      changeFrequency: "weekly",
      priority: 1,
      images: HOMEPAGE_IMAGES,
    },
    {
      url: `${SITE_URL}/blog`,
      ...newestBlog,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/services`,
      ...lastModifiedFor("/services"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...SYMPTOMS.map((symptom) => ({
      url: `${SITE_URL}/services/${symptom.slug}`,
      ...lastModifiedFor(`/services/${symptom.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...CASE_STUDIES.map((study) => ({
      url: `${SITE_URL}/projects/${study.slug}`,
      ...lastModifiedFor(`/projects/${study.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${SITE_URL}${study.seo.image}`],
    })),
    {
      url: `${SITE_URL}/engineering/phase`,
      ...lastModifiedFor("/engineering/phase"),
      changeFrequency: "monthly",
      priority: 0.6,
      images: [`${SITE_URL}/engineering/phase/og.jpg`],
    },
    {
      url: `${SITE_URL}/privacy`,
      ...lastModifiedFor("/privacy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      ...lastModifiedFor("/terms"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      ...lastModifiedFor("/refund-policy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const blogEntries: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${SITE_URL}/blog/${blog.slug}`,
    lastModified: new Date(blog.updatedAt ?? blog.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
    ...(blog.coverImageUrl ? { images: [blog.coverImageUrl] } : {}),
  }));

  return [...staticEntries, ...blogEntries];
}
