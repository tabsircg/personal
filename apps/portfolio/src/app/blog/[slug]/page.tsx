import "@open-notion/assets/doc.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocRenderer } from "@open-notion/serializers/react";
import { docToToc } from "@open-notion/serializers/toc";
import { getBlogNav, getPost } from "@/lib/posts";
import PostHeader from "@/components/Blog/post/PostHeader";
import PostFooter from "@/components/Blog/post/PostFooter";
import Toc from "@/components/Blog/post/Toc";
import TocIsland from "@/components/Blog/post/TocIsland";
import FeltMeter from "@/components/Blog/post/FeltMeter";
import Share from "@/components/Blog/post/Share";
import BlogPostJsonLd from "@/components/Blog/post/BlogPostJsonLd";
import Script from "next/script";
import "@/components/Blog/blog.css";
import "@/components/Blog/post/post.css";

type RouteParams = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const blogs = await getBlogNav();
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: RouteParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Not found" };
  const url = `/blog/${post.slug}`;
  return {
    title: `${post.title} - tabsircg.com`,
    description: post.dek,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.dek,
      type: "article",
      url,
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.dek,
    },
    keywords: post.tags,
  };
}

export default async function PostPage({ params }: { params: RouteParams }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const toc = docToToc(post.body);
  const url = `https://tabsircg.com/blog/${post.slug}`;

  return (
    <article className="plate plate--light post">
      <Script
        src="https://cdn.jsdelivr.net/npm/@open-notion/assets@latest/hydration.js/+esm"
        type="module"
        strategy="afterInteractive"
      />

      <BlogPostJsonLd post={post} />

      <div className="post__grid">
        <aside className="post__rail" aria-label="Table of contents">
          <Toc items={toc} />
        </aside>

        <div className="post__main">
          <PostHeader post={post} />

          <Toc items={toc} variant="inline" />

          <div className="post__body">
            <DocRenderer doc={post.body} />
          </div>

          <PostFooter prev={post.prev ?? null} next={post.next ?? null} />
        </div>

        <aside className="post__aside" aria-label="Article actions">
          <FeltMeter slug={post.slug} />
          <Share url={url} title={post.title} />
        </aside>
      </div>

      <TocIsland />
    </article>
  );
}
