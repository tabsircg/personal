"use client";

import { Suspense, use, useMemo } from "react";
import { X } from "@phosphor-icons/react";
import type { TypedEditor } from "@open-notion/editor";
import { Button } from "@zyncat/ui/button";
import { Sheet } from "@zyncat/ui/sheet";
import { Blank, Blanks } from "@/components/blank";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";

function PreviewContent({ html }: { html: Promise<string> }) {
  return <div dangerouslySetInnerHTML={{ __html: use(html) }} />;
}

function PreviewTitle() {
  const title = useBlogEditorStore((s) => s.blogFormData.title);
  const dek = useBlogEditorStore((s) => s.blogFormData.dek);
  return (
    <div className="pb-6">
      <h2 className="head text-display text-balance">{title || "Untitled"}</h2>
      {dek && <p className="mt-2 text-body-lg text-secondary">{dek}</p>}
    </div>
  );
}

export default function Preview({
  open,
  onOpenChange,
  editor,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editor: TypedEditor;
}) {
  const html = useMemo(() => (open ? editor.getHTML() : null), [open, editor]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange} side="right">
      <div role="dialog" aria-label="Preview" className="sheet" data-wide>
        <div className="flex justify-end">
          <Button
            variant="ghost"
            iconOnly
            aria-label="Close"
            onClick={() => onOpenChange(false)}
          >
            <X />
          </Button>
        </div>
        <PreviewTitle />
        {html && (
          <Suspense
            fallback={
              <Blanks
                label="Loading the preview"
                className="flex flex-col gap-4"
              >
                <Blank />
                <Blank w="92%" />
                <Blank w="84%" />
                <Blank w="96%" />
              </Blanks>
            }
          >
            <PreviewContent html={html} />
          </Suspense>
        )}
      </div>
    </Sheet>
  );
}
