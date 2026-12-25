"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@zyncat/ui/button";
import { Dialog } from "@zyncat/ui/dialog";
import { Textarea } from "@zyncat/ui/textarea";
import { generateBlogDraft } from "@/actions/aiActions";
import ConfigSelect from "@/components/write-post/writeMetadata/ConfigSelect";
import { routes } from "@/config/routes";
import { callWithToast } from "@/lib/utils";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";

export function AiDraftBlogModal() {
  const router = useRouter();
  const isOpen = useBlogEditorStore((s) => s.isAiDraftDialogOpen);
  const { closeAiDraftDialog, setBlogFormData } = useBlogEditorStore.getState();
  const [topic, setTopic] = useState("");
  const [kind, setKind] = useState("essay");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const trimmed = topic.trim();

  const close = () => {
    if (isSubmitting) return;
    setTopic("");
    setKind("essay");
    closeAiDraftDialog();
  };

  const generate = async () => {
    setIsSubmitting(true);
    const result = await callWithToast(
      () => generateBlogDraft(trimmed, kind || undefined),
      {
        loading: "Researching and drafting",
        success: "Draft created",
        err: "The draft wasn’t written. Your topic is still here.",
      },
    );
    setIsSubmitting(false);

    if (result?.status === "success") {
      setBlogFormData(result.data);
      setTopic("");
      closeAiDraftDialog();
      router.push(routes.postEditor(result.data.blogId));
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !open && close()}
      title="Draft with AI"
      description="It researches the web, then writes a first version you can edit."
      footer={
        <>
          <Button variant="secondary" onClick={close} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={generate} disabled={!trimmed} loading={isSubmitting}>
            Write a draft
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <Textarea
          id="ai-topic"
          label="What is it about?"
          helper="Name the angle, the reader and what is at stake."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          minRows={4}
          max={500}
          disabled={isSubmitting}
        />
        <ConfigSelect
          label="Kind"
          field="kinds"
          value={kind}
          onChange={setKind}
        />
      </div>
    </Dialog>
  );
}
