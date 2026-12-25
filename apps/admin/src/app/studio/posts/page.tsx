"use client";

import { Plus } from "@phosphor-icons/react";
import { mutate } from "swr";
import { Button } from "@zyncat/ui/button";
import BlogShareModal from "@/components/managePosts/BlogShareModal";
import { PostList } from "@/components/managePosts/PostList";
import ThumbnailModal from "@/components/managePosts/ThumbnailModal";
import { PageHeader } from "@/components/ui/common/PageHeader";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";

const refreshPosts = () =>
  mutate((key) => typeof key === "string" && key.startsWith("/api/blogs"));

export default function PostsPage() {
  return (
    <>
      <PageHeader title="Posts">
        <Button onClick={useBlogEditorStore.getState().openCreateDialog}>
          <Plus />
          New post
        </Button>
      </PageHeader>
      <PostList />
      <ThumbnailModal onSaved={refreshPosts} />
      <BlogShareModal />
    </>
  );
}
