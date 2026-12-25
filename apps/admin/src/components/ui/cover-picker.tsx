"use client";

import { useRef } from "react";
import { UploadSimple } from "@phosphor-icons/react";
import { Button } from "@zyncat/ui/button";
import Img from "./image";

export function CoverPicker({
  src,
  isLoading = false,
  onPick,
}: {
  src: string | undefined;
  isLoading?: boolean;
  onPick: (file: File) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col items-start gap-3">
      {src && (
        <Img
          src={src}
          alt="Cover"
          className="aspect-video w-full rounded-lg object-cover"
        />
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button
          variant="secondary"
          loading={isLoading}
          onClick={() => inputRef.current?.click()}
        >
          <UploadSimple />
          {src ? "Choose another image" : "Choose an image"}
        </Button>
        <span className="text-caption text-muted">
          1200 by 630 looks best when shared
        </span>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label="Cover image"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onPick(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}
