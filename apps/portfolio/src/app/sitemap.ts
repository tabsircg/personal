import { MetadataRoute } from "next";
import { getPageData } from "@/lib/pageData";
import { getBlogNav } from "@/lib/posts";
import { SITE_URL } from "@/lib/identity";
import { SYMPTOMS } from "@/content/services";

export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pageData, blogs] = await Promise.all([getPageData(), getBlogNav()]);

  const homepageImages = [
    pageData.profilePicture,
    ...pageData.projects.flatMap((p) =>
      p.stills.filter((s) => s.kind === "image").map((s) => s.url),
    ),
    ...pageData.credentials.map((c) => c.image),
  ].filter(Boolean);

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: homepageImages,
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
