"use client";

import { useRouter } from "next/navigation";
import { DotsThree } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import { Dropdown } from "@zyncat/ui/dropdown";
import {
  BlogStatus,
  type BlogDraftDB,
  type PublishedBlogDB,
} from "@tabsircg/schemas/blog";
import {
  deleteBlog,
  featureBlog,
  toggleBlogStatus,
} from "@/actions/blogActions";
import { clientEnv } from "@/config/env.client";
import { routes } from "@/config/routes";
import { callWithToast } from "@/lib/utils";
import useUIStore from "@/stores/UIStore";

export type ListedPost = PublishedBlogDB | BlogDraftDB;

export const postUrl = (slug: string) =>
  `${clientEnv.BLOG_ORIGIN}/blog/${slug}`;

export function PostMenu({
  post,
  onChanged,
}: {
  post: ListedPost;
  onChanged: () => void;
}) {
  const router = useRouter();
  const { openModal } = useUIStore.getState();
  const isLive = post.status === BlogStatus.published;
  const isDraft = post.status === BlogStatus.draft;

  const run = async (
    action: () => ReturnType<typeof featureBlog>,
    success: string,
  ) => {
    const result = await callWithToast(action, {
      loading: "Working on it",
      success,
      err: "That didn’t go through",
    });
    if (result?.status === "success") onChanged();
  };

  return (
    <Dropdown
      align="end"
      ariaLabel={`Actions for ${post.title}`}
      trigger={
        <Button
          variant="ghost"
          iconOnly
          aria-label={`Actions for ${post.title}`}
        >
          <DotsThree weight="bold" />
        </Button>
      }
      items={[
        {
          items: [
            {
              id: "edit",
              label: "Edit",
              onSelect: () => router.push(routes.postEditor(post.blogId)),
            },
            ...(isDraft
              ? []
              : [
                  {
                    id: "cover",
                    label: "Change cover",
                    onSelect: () =>
                      openModal("blogThumbnail", {
                        data: {
                          blogId: post.blogId,
                          thumbnailUrl: post.coverImageUrl,
                        },
                      }),
                  },
                  {
                    id: "share",
                    label: "Share",
                    onSelect: () =>
                      openModal("blogShare", {
                        data: { url: postUrl(post.slug), title: post.title },
                      }),
                  },
                ]),
            ...(isLive
              ? [
                  {
                    id: "feature",
                    label: "Feature it",
                    onSelect: () =>
                      run(() => featureBlog(post.blogId), "Now featured"),
                  },
                ]
              : []),
          ],
        },
        {
          items: [
            ...(isDraft
              ? []
              : [
                  {
                    id: "status",
                    label: isLive ? "Unpublish" : "Publish",
                    onSelect: () =>
                      openModal("confirmation", {
                        data: {
                          title: isLive
                            ? "Take this post down?"
                            : "Publish this post?",
                          message: isLive
                            ? `${post.title} leaves the site. You can put it back later.`
                            : `${post.title} goes live on the site.`,
                          confirmText: isLive ? "Unpublish" : "Publish",
                          onConfirm: () =>
                            run(
                              () => toggleBlogStatus(post.blogId),
                              isLive ? "Taken down" : "Published",
                            ),
                        },
                      }),
                  },
                ]),
            {
              id: "delete",
              label: "Delete",
              danger: true,
              onSelect: () =>
                openModal("confirmation", {
                  data: {
                    title: "Delete this post?",
                    message: `${post.title} is gone for good, from here and from the site.`,
                    confirmText: "Delete post",
                    danger: true,
                    onConfirm: () =>
                      run(() => deleteBlog(post.blogId), "Post deleted"),
                  },
                }),
            },
          ],
        },
      ]}
    />
  );
}
