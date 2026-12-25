import type { Page } from "@/document";
import type { Post } from "@/lib/posts";
import { blogPage, tagPage } from "./blog";
import { postPage } from "./post";

export const blogPages = (posts: Post[]): Page[] => {
  const tags = [...new Set(posts.flatMap((post) => post.tags))].sort();
  return [
    blogPage(posts, tags),
    ...tags.map((tag) => tagPage(tag, posts, tags)),
    ...posts.map((post, index) =>
      postPage(post, { older: posts[index + 1], newer: posts[index - 1] }),
    ),
  ];
};
