"use client";

import { useTransition } from "react";
import { CoverPicker } from "@/components/ui/cover-picker";
import { uploadCover } from "@/lib/uploadCover";
import { callWithToast } from "@/lib/utils";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";

export default function CoverImageSection() {
  const coverImageUrl = useBlogEditorStore((s) => s.blogFormData.coverImageUrl);
  const [isUploading, startUpload] = useTransition();

  const upload = (file: File) =>
    startUpload(async () => {
      const { blogFormData, setBlogFormData } = useBlogEditorStore.getState();
      await callWithToast(
        async () =>
          setBlogFormData({
            coverImageUrl: await uploadCover(file, blogFormData.blogId),
          }),
        {
          loading: "Uploading the cover",
          success: "Cover added",
          err: "The cover didn’t upload. Try it again.",
        },
      );
    });

  return (
    <CoverPicker src={coverImageUrl} isLoading={isUploading} onPick={upload} />
  );
}
