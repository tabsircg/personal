"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@zyncat/ui/button";
import { Dialog } from "@zyncat/ui/dialog";
import { publishBlog } from "@/actions/blogActions";
import { routes } from "@/config/routes";
import { callWithToast } from "@/lib/utils";

export function PublishBlog({
  blogId,
  isOpen,
  onClose,
  onSave,
}: {
  blogId: string;
  isOpen: boolean;
  onClose: () => void;
  onSave: () => Promise<boolean>;
}) {
  const [isPublishing, setIsPublishing] = useState(false);
  const router = useRouter();

  const publish = async () => {
    setIsPublishing(true);
    const result = await callWithToast(
      async () => {
        if (!(await onSave()))
          throw new Error(
            "The last changes didn’t save, so nothing went live.",
          );
        return publishBlog(blogId);
      },
      {
        loading: "Publishing",
        success: "Published. The site updates in a minute or two.",
        err: "It wasn’t published",
      },
    );
    if (result?.status === "success") {
      router.push(routes.postDrafts);
      return;
    }
    setIsPublishing(false);
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onClose}
      title="Publish this post?"
      description="Your latest changes are saved first, then the post goes live."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isPublishing}>
            Keep writing
          </Button>
          <Button onClick={publish} loading={isPublishing}>
            Publish
          </Button>
        </>
      }
    />
  );
}
