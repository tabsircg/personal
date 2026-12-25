import { Heart } from "@/components/blog/heart";
import { PostBody } from "@/components/blog/post-body";
import { PostFacts } from "@/components/blog/post-entry";
import { Share } from "@/components/blog/share";
import { TagLinks } from "@/components/blog/tag-links";
import { TocList } from "@/components/blog/toc";
import { Notebook } from "@/components/home/notebook";
import { TurnLink } from "@/components/home/turn-link";
import { JsonLd, type Page } from "@/document";
import { BRAND_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/identity";
import { outlineOf } from "@/lib/outline";
import type { Post } from "@/lib/posts";

interface Neighbours {
  older?: Post;
  newer?: Post;
}

const AUTHOR = { "@type": "Person", name: BRAND_NAME, url: SITE_URL };

const graphOf = (post: Post) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.dek,
  datePublished: new Date(post.publishedAt).toISOString(),
  dateModified: new Date(post.updatedAt).toISOString(),
  author: AUTHOR,
  publisher: AUTHOR,
  mainEntityOfPage: { "@type": "WebPage", "@id": SITE_URL + post.path },
  url: SITE_URL + post.path,
  keywords: post.tags.join(", "),
  articleSection: post.kind,
});

function PostArticle({ post, older, newer }: { post: Post } & Neighbours) {
  const toc = outlineOf(post.blocks);

  return (
    <article className="post">
      <JsonLd graph={graphOf(post)} />

      <header className="home__intro">
        <nav className="post__crumbs" aria-label="Breadcrumb">
          <TurnLink href="/">{SITE_DOMAIN}</TurnLink> /{" "}
          <TurnLink href="/blog">blog</TurnLink>
        </nav>
        <h1>{post.title}</h1>
        <p>{post.dek}</p>
        <p className="entry__facts">
          <PostFacts post={post} />
        </p>
        <TagLinks tags={post.tags} />
      </header>

      {toc.length ? (
        <details className="post__contents">
          <summary>Contents</summary>
          <TocList items={toc} />
        </details>
      ) : null}

      <div className="post__spread">
        {toc.length ? (
          <aside className="post__margin">
            <nav className="post__pinned toc" aria-label="Table of contents">
              <TocList items={toc} />
            </nav>
          </aside>
        ) : null}
        <PostBody blocks={post.blocks} />
        <aside
          className="post__margin post__margin--right"
          aria-label="Article actions"
        >
          <div className="post__pinned">
            <Heart slug={post.slug} />
            <Share url={SITE_URL + post.path} title={post.title} />
          </div>
        </aside>
      </div>

      <nav className="note__end" aria-label="More writing">
        {older ? (
          <TurnLink href={older.path} rel="prev">
            Previous: {older.title}
          </TurnLink>
        ) : null}
        {newer ? (
          <TurnLink href={newer.path} rel="next">
            Next: {newer.title}
          </TurnLink>
        ) : null}
        <TurnLink href="/blog">All writing</TurnLink>
      </nav>
    </article>
  );
}

export const postPage = (post: Post, neighbours: Neighbours): Page => ({
  path: post.path,
  bundle: "notebook",
  title: `${post.title} - ${SITE_DOMAIN}`,
  shareTitle: post.title,
  description: post.dek,
  keywords: post.tags,
  article: {
    published: new Date(post.publishedAt).toISOString(),
    tags: post.tags,
  },
  body: (
    <Notebook path={post.path}>
      <PostArticle post={post} {...neighbours} />
    </Notebook>
  ),
});
