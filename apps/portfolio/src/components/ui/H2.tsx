import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type HeadingBase = HTMLAttributes<HTMLElement>;

export const H2 = ({ className, ...props }: HeadingBase) => (
  <h2
    {...props}
    className={cn(
      "face-serif text-h2",
      "em-accent",
      className,
    )}
  />
);

type H3Variant = "column" | "widget" | "serif" | "editorial";

const H3_CLASSES: Record<H3Variant, string> = {
  column: "label text-muted mb-2",
  widget: "font-mono text-xs text-muted tracking-wider m-0",
  serif: "face-serif text-h3",
  editorial: "m-0 font-serif italic text-h3",
};

export const H3 = ({
  variant = "column",
  className,
  ...props
}: HeadingBase & { variant?: H3Variant }) => (
  <h3 {...props} className={cn(H3_CLASSES[variant], className)} />
);
