"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@zyncat/ui/button";
import { Dialog } from "@zyncat/ui/dialog";
import { TextField } from "@zyncat/ui/text-field";
import { startBlogWriting } from "@/actions/blogActions";
import { routes } from "@/config/routes";
import { callWithToast } from "@/lib/utils";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";

export function CreateBlogModal() {
  const [title, setTitle] = useState("");
  const router = useRouter();
  const { closeCreateDialog, setBlogFormData } = useBlogEditorStore.getState();
  const isOpen = useBlogEditorStore((state) => state.isCreateDialogOpen);
  const trimmed = title.trim();

  const create = async () => {
    if (!trimmed) return;
    setTitle("");
    closeCreateDialog();

    const result = await callWithToast(() => startBlogWriting(trimmed), {
      loading: "Creating the draft",
      success: "Draft created",
      err: "The draft wasn’t created. Try again.",
    });

    if (result?.status === "success") {
      setBlogFormData(result.data);
      router.push(routes.postEditor(result.data.blogId));
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={closeCreateDialog}
      title="New draft"
      description="A working title is enough. You can change it while you write."
      footer={
        <>
          <Button variant="secondary" onClick={closeCreateDialog}>
            Cancel
          </Button>
          <Button onClick={create} disabled={!trimmed}>
            Start writing
          </Button>
        </>
      }
    >
      <TextField
        id="blogTitle"
        label="Working title"
        size="lg"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") create();
        }}
        htmlProps={{ autoFocus: true }}
      />
    </Dialog>
  );
}
