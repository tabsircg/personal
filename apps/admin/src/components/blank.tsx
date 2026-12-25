import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Blanks({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div role="status" aria-label={label} className={cn("blanks", className)}>
      {children}
    </div>
  );
}

export function Blank({
  w = "100%",
  h = "0.75rem",
  box = false,
}: {
  w?: string;
  h?: string;
  box?: boolean;
}) {
  return (
    <span
      className={cn("blank", box && "blank-box")}
      style={{ "--blank-w": w, "--blank-h": h } as CSSProperties}
    />
  );
}

export function BlankRows({
  rows,
  className = "h-12",
}: {
  rows: number;
  className?: string;
}) {
  return Array.from({ length: rows }, (_, index) => (
    <div
      key={index}
      className={cn(
        "flex items-center justify-between gap-6 border-b border-subtle",
        className,
      )}
    >
      <Blank w={`${58 - (index % 4) * 9}%`} />
      <Blank w="2.5rem" />
    </div>
  ));
}
