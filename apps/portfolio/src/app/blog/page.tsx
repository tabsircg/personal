import type { Metadata } from "next";
import { getBlogTags, getFeaturedBlog, getRecentBlogs } from "@/lib/posts";
import { BLOG_LANDING } from "@/content/blog";
import PageTitle from "@/components/Blog/PageTitle";
import PostSection from "@/components/Blog/PostSection";
import BlogArchive from "@/components/Blog/BlogArchive";
import "@/components/Blog/blog.css";

const LATEST_SHOWN = 3;

export function generateMetadata(): Metadata {
  return {
    title: BLOG_LANDING.metaTitle,
    description: BLOG_LANDING.metaDescription,
    alternates: { canonical: "/blog" },
    openGraph: {
      title: BLOG_LANDING.metaTitle,
      description: BLOG_LANDING.metaDescription,
      type: "website",
      url: "/blog",
    },
  };
}

export default async function BlogIndexPage() {
  const [featured, page, tags] = await Promise.all([
    getFeaturedBlog(),
    getRecentBlogs(),
    getBlogTags(),
  ]);
  const rest = page.items.filter((b) => b.slug !== featured?.slug);

  return (
    <div className="plate plate--light blog-page">
      <div className="blog-page__inner">
        <PageTitle
          heading={BLOG_LANDING.heading}
          tagline={BLOG_LANDING.tagline}
        />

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
