"use client";

import { useState } from "react";
import { useShallow } from "zustand/shallow";
import { Button } from "@zyncat/ui/button";
import { Dialog } from "@zyncat/ui/dialog";
import { updateBlogCoverImage } from "@/actions/blogActions";
import { CoverPicker } from "@/components/ui/cover-picker";
import { uploadCover } from "@/lib/uploadCover";
import { callWithToast } from "@/lib/utils";
import useUIStore from "@/stores/UIStore";

export default function ThumbnailModal({ onSaved }: { onSaved: () => void }) {
  const { isOpen, data } = useUIStore(
    useShallow((state) => state.modals.blogThumbnail),
  );
  const closeModal = useUIStore((state) => state.closeAllModals);
  const [picked, setPicked] = useState<{ file: File; url: string } | null>(
    null,
  );
  const [isSaving, setIsSaving] = useState(false);

  const reset = () => {
    if (picked) URL.revokeObjectURL(picked.url);
    setPicked(null);
  };

  const close = () => {
    reset();
    closeModal();
  };

  const save = async () => {
    if (!picked || !data) return;
    setIsSaving(true);
    const result = await callWithToast(
      async () => {
        const key = await uploadCover(picked.file, data.blogId);
        const updated = await updateBlogCoverImage(data.blogId, key);
        if (updated.status !== "success") throw new Error(updated.message);
        return updated;
      },
      {
        loading: "Uploading the cover",
        success: "Cover saved",
        err: "The cover didn’t save. The old one is still up.",
      },
    );
    setIsSaving(false);
    if (result?.status !== "success") return;
    close();
    onSaved();
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={close}
      title="Cover image"
      footer={
        <>
          {picked && (
            <Button variant="ghost" onClick={reset} disabled={isSaving}>
              Undo
            </Button>
          )}
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={save} disabled={!picked} loading={isSaving}>
            Save cover
          </Button>
        </>
      }
    >
      <CoverPicker
        src={picked?.url ?? data?.thumbnailUrl}
        onPick={(file) => {
          reset();
          setPicked({ file, url: URL.createObjectURL(file) });
        }}
      />
    </Dialog>
  );
}
