import type { BlockNode, DocContent } from "@open-notion/serializers";
import type { ApiResponse } from "@tabsircg/schemas/api";
import type { PublishedBlogDB } from "@tabsircg/schemas/blog";
import { MEDIA_URL } from "./identity";

export interface Post extends Pick<
  PublishedBlogDB,
  | "slug"
  | "title"
  | "dek"
  | "excerpt"
  | "kind"
  | "tags"
  | "readTime"
  | "featuredAt"
  | "publishedAt"
  | "updatedAt"
> {
  path: string;
  cover: string;
  blocks: BlockNode[];
}

const readEnv = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
};

const fetchAdmin = async <T>(path: string): Promise<T> => {
  const response = await fetch(readEnv("ADMIN_ORIGIN") + path, {
    headers: { serverToken: readEnv("SERVER_TOKEN") },
  });
  if (!response.ok) throw new Error(`${path}: admin said ${response.status}`);
  const body = (await response.json()) as ApiResponse<T>;
  if (body.status === "error") throw new Error(`${path}: ${body.message}`);
  return body.data;
};

const readPost = async ({ slug }: Pick<Post, "slug">): Promise<Post> => {
  const blog = await fetchAdmin<PublishedBlogDB>(
    `/api/blogs/${encodeURIComponent(slug)}`,
  );
  const { content } = JSON.parse(blog.content) as DocContent;
  return {
    ...blog,
    path: `/blog/${slug}`,
    excerpt: blog.excerpt || blog.dek,
    cover: blog.coverImageUrl && new URL(blog.coverImageUrl, MEDIA_URL).href,
    blocks: content,
  };
};

export const readPosts = async () => {
  const published = await fetchAdmin<Pick<Post, "slug">[]>("/api/blogs/nav");
  return Promise.all(published.map(readPost));
};

export const formatDate = (time: number) =>
  new Date(time).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
