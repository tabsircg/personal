"use client";

import { useEffect } from "react";
import { Button } from "@zyncat/ui/button";
import { Tooltip } from "@zyncat/ui/tooltip";
import { cn } from "@/lib/utils";
import { useBlogEditorStore } from "@/stores/BlogEditorStore";

export type EditorPanel = "preview" | "settings" | "publish";

const PANEL_KEYS: Record<string, EditorPanel> = {
  p: "preview",
  ",": "settings",
  Enter: "publish",
};

const SAVE_NOTE = {
  idle: "Saves as you write",
  saving: "Saving",
  saved: "Saved",
  failed: "Not saved. Keep this tab open, the next change tries again.",
};

export default function EditorHeader({
  isBusy,
  onOpen,
}: {
  isBusy: boolean;
  onOpen: (panel: EditorPanel) => void;
}) {
  useEffect(() => {
    if (isBusy) return;
    const onKey = (e: KeyboardEvent) => {
      const panel = PANEL_KEYS[e.key];
      if (!panel || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey) return;
      e.preventDefault();
      e.stopPropagation();
      onOpen(panel);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [isBusy, onOpen]);

  return (
    <header className="editor-bar">
      <SaveNote />
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <Tooltip content="Preview" shortcut="⌘P">
          <Button variant="ghost" onClick={() => onOpen("preview")}>
            Preview
          </Button>
        </Tooltip>
        <Tooltip content="Settings" shortcut="⌘,">
          <Button variant="ghost" onClick={() => onOpen("settings")}>
            Settings
          </Button>
        </Tooltip>
        <Tooltip content="Publish" shortcut="⌘⏎">
          <Button onClick={() => onOpen("publish")}>Publish</Button>
        </Tooltip>
      </div>
    </header>
  );
}

function SaveNote() {
  const status = useBlogEditorStore((s) => s.saveStatus);
  return (
    <p
      aria-live="polite"
      className={cn(
        "min-w-0 text-caption",
        status === "failed" ? "text-danger" : "text-muted",
        status === "idle" && "max-sm:sr-only",
      )}
    >
      {SAVE_NOTE[status]}
    </p>
  );
}
