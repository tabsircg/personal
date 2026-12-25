"use client";

import { useTransition } from "react";
import { Button } from "@zyncat/ui/button";
import { featureBlog } from "@/actions/blogActions";
import { getTimeSince } from "@/lib/appUtils";
import { callWithToast } from "@/lib/utils";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";

export function FeatureRow() {
  const parentBlogId = useBlogEditorStore((s) => s.blogFormData.parentBlogId);
  const featuredAt = useBlogEditorStore((s) => s.blogFormData.featuredAt);
  const [isFeaturing, startFeaturing] = useTransition();

  const feature = () =>
    startFeaturing(async () => {
      if (!parentBlogId) return;
      const result = await callWithToast(() => featureBlog(parentBlogId), {
        loading: "Featuring the post",
        success: "Now featured",
        err: "It wasn’t featured",
      });
      if (result?.status === "success")
        useBlogEditorStore
          .getState()
          .setBlogFormData({ featuredAt: Date.now() });
    });

  return (
    <div className="flex min-h-11 items-center justify-between gap-4">
      <p className="text-secondary">
        {!parentBlogId
          ? "Publish it once, then you can feature it."
          : featuredAt
            ? `Featured ${getTimeSince(featuredAt)}.`
            : "Not featured."}
      </p>
      <Button
        variant="secondary"
        size="sm"
        disabled={!parentBlogId}
        loading={isFeaturing}
        onClick={feature}
      >
        {featuredAt ? "Feature again" : "Feature it"}
      </Button>
    </div>
  );
}
