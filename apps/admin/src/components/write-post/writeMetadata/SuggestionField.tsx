"use client";

import { useState } from "react";
import { Button } from "@zyncat/ui/button";
import { Collapse } from "@zyncat/ui/collapse";
import { TextField } from "@zyncat/ui/text-field";
import { Textarea } from "@zyncat/ui/textarea";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";
import { pendingText, type ProseKey } from "./suggestions";

const APPLIED_MS = 1400;

export function SuggestionField({
  field,
  label,
  helper,
  suggested,
  onSettled,
  isLong = false,
}: {
  field: ProseKey;
  label: string;
  helper?: string;
  suggested: string | undefined;
  onSettled: (field: ProseKey) => void;
  isLong?: boolean;
}) {
  const value = useBlogEditorStore((s) => s.blogFormData[field]) ?? "";
  const { setBlogFormData } = useBlogEditorStore.getState();
  const [justApplied, setJustApplied] = useState(false);
  const pending = pendingText(suggested, value);

  const accept = () => {
    if (!pending) return;
    setBlogFormData({ [field]: pending });
    onSettled(field);
    setJustApplied(true);
    setTimeout(() => setJustApplied(false), APPLIED_MS);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!pending || e.shiftKey) return;
    if (e.key === "Tab") {
      e.preventDefault();
      accept();
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onSettled(field);
    }
  };

  const shared = {
    id: field,
    label,
    helper,
    success: justApplied ? "Applied" : undefined,
    value,
    onKeyDown,
  };

  return (
    <div>
      {isLong ? (
        <Textarea
          {...shared}
          minRows={2}
          onChange={(e) => setBlogFormData({ [field]: e.target.value })}
        />
      ) : (
        <TextField
          {...shared}
          onChange={(e) => setBlogFormData({ [field]: e.target.value })}
        />
      )}
      <Collapse open={pending !== null}>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <p className="min-w-0 flex-1 basis-64 text-strong">{pending}</p>
          <div className="flex">
            <Button
              variant="ghost"
              size="sm"
              aria-keyshortcuts="Escape"
              onClick={() => onSettled(field)}
            >
              Skip
            </Button>
            <Button
              variant="secondary"
              size="sm"
              aria-keyshortcuts="Tab"
              onClick={accept}
            >
              Use this
            </Button>
          </div>
        </div>
      </Collapse>
    </div>
  );
}
