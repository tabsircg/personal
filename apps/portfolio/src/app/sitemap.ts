import { MetadataRoute } from "next";
import { getBlogNav } from "@/lib/posts";
import { SITE_URL } from "@/lib/identity";
import { SYMPTOMS } from "@/content/services";

const HOMEPAGE_IMAGES = [`${SITE_URL}/headshot.webp`, `${SITE_URL}/og.jpg`];

export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getBlogNav();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: HOMEPAGE_IMAGES,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...SYMPTOMS.map((symptom) => ({
      url: `${SITE_URL}/services/${symptom.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/projects/postchart`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/projects/postchart/og.jpg`],
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refund-policy`,
      lastModified: new Date(),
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
