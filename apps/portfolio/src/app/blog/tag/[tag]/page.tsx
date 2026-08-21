import type { Metadata } from "next";
import { getBlogTags, getRecentBlogs } from "@/lib/posts";
import { BLOG_LANDING } from "@/content/blog";
import PageTitle from "@/components/Blog/PageTitle";
import BlogArchive from "@/components/Blog/BlogArchive";
import "@/components/Blog/blog.css";

type RouteParams = Promise<{ tag: string }>;

export async function generateStaticParams() {
  const tags = await getBlogTags();
  return tags.filter((t) => t !== "all").map((tag) => ({ tag }));
}

export async function generateMetadata({
  params,
}: {
  params: RouteParams;
}): Promise<Metadata> {
  const { tag } = await params;
  const active = decodeURIComponent(tag);
  return {
    title: `#${active} - Writing`,
    alternates: { canonical: `/blog/tag/${tag}` },
  };
}

export default async function BlogTagPage({ params }: { params: RouteParams }) {
  const { tag } = await params;
  const active = decodeURIComponent(tag);

  const [page, tags] = await Promise.all([
    getRecentBlogs(),
    getBlogTags(),
  ]);
  const filtered = page.items.filter((b) => b.tags.includes(active));

  return (
    <div className="plate plate--light blog-page">
      <div className="blog-page__inner">
        <PageTitle
          heading={BLOG_LANDING.heading}
          tagline={BLOG_LANDING.tagline}
        />

        <BlogArchive posts={filtered} tags={tags} active={active} />
      </div>
    </div>
  );
}
