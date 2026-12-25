import { Archive } from "@/components/blog/archive";
import { PostEntry } from "@/components/blog/post-entry";
import { tagPath } from "@/components/blog/tag-links";
import { Letters } from "@/components/home/letters";
import { Notebook } from "@/components/home/notebook";
import { PenMark } from "@/components/home/pen-mark";
import { BLOG_LANDING } from "@/content/blog";
import type { Page } from "@/document";
import type { Post } from "@/lib/posts";

const LATEST_SHOWN = 3;

function BlogIntro() {
  return (
    <header className="home__intro">
      <h1>
        <span className="home__spoken">{BLOG_LANDING.heading}</span>
        <span className="home__line" aria-hidden="true">
          <Letters text={BLOG_LANDING.heading} />
          <PenMark id="blog-title" shape="underline" />
        </span>
      </h1>
      <p>{BLOG_LANDING.tagline}</p>
    </header>
  );
}

function PostSection({ title, posts }: { title: string; posts: Post[] }) {
  if (!posts.length) return null;

  return (
    <section>
      <h2>{title}</h2>
      <ul className="entries">
        {posts.map((post) => (
          <PostEntry post={post} />
        ))}
      </ul>
    </section>
  );
}

export const blogPage = (posts: Post[], tags: string[]): Page => {
  const featured = posts
    .filter((post) => post.featuredAt)
    .sort((a, b) => Number(b.featuredAt) - Number(a.featuredAt))
    .slice(0, 1);
  const latest = posts
    .filter((post) => !featured.includes(post))
    .slice(0, LATEST_SHOWN);

  return {
    path: "/blog",
    bundle: "notebook",
    title: BLOG_LANDING.metaTitle,
    description: BLOG_LANDING.metaDescription,
    body: (
      <Notebook path="/blog">
        <BlogIntro />
        <PostSection title="Featured" posts={featured} />
        <PostSection title="Latest" posts={latest} />
        <Archive posts={posts} tags={tags} active="all" />
      </Notebook>
    ),
  };
};

export const tagPage = (tag: string, posts: Post[], tags: string[]): Page => ({
  path: `/blog/tag/${tag}`,
  bundle: "notebook",
  title: `#${tag} - Writing`,
  description: `${BLOG_LANDING.metaDescription} Posts tagged #${tag}.`,
  body: (
    <Notebook path={tagPath(tag)}>
      <BlogIntro />
      <Archive
        posts={posts.filter((post) => post.tags.includes(tag))}
        tags={tags}
        active={tag}
      />
    </Notebook>
  ),
});
