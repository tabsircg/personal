import type { Metadata } from "next";
import {
  getBlogTags,
  getFeaturedBlog,
  getRecentBlogs,
  getSiteConfig,
} from "@/lib/posts";
import PageTitle from "@/components/Blog/PageTitle";
import PostSection from "@/components/Blog/PostSection";
import BlogArchive from "@/components/Blog/BlogArchive";
import "@/components/Blog/blog.css";

const LATEST_SHOWN = 3;

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteConfig();
  const landing = site?.blogLanding;
  const title = landing?.metaTitle || "Writing - tabsircg.com";
  const description =
    landing?.metaDescription || "Field notes from a software engineer.";
  return {
    title,
    description,
    alternates: { canonical: "/blog" },
    openGraph: {
      title,
      description,
      type: "website",
      url: "/blog",
    },
  };
}

export default async function BlogIndexPage() {
  const [featured, page, site, tags] = await Promise.all([
    getFeaturedBlog(),
    getRecentBlogs(),
    getSiteConfig(),
    getBlogTags(),
  ]);
  const rest = page.items.filter((b) => b.slug !== featured?.slug);

  const landing = site?.blogLanding;
  const heading = landing?.heroHeading || "Writing";
  const tagline =
    landing?.heroTagline || "Field notes from a software engineer.";

  return (
    <div className="plate plate--light blog-page">
      <div className="blog-page__inner">
        <PageTitle heading={heading} tagline={tagline} />

        <PostSection
          label="Featured Posts"
          posts={featured ? [featured] : []}
        />

        <PostSection label="Latest Posts" posts={rest.slice(0, LATEST_SHOWN)} />

        <BlogArchive posts={page.items} tags={tags} active="all" />
      </div>
    </div>
  );
}
