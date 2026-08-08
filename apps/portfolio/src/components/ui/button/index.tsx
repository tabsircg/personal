import { cn } from "@/lib/utils";
import "./button.css";

type Variant = "download" | "cta" | "solid";

type ButtonProps = {
  href?: string;
  label?: string;
  className?: string;
  variant?: Variant;
} & Omit<React.ComponentProps<"a">, "href" | "ref">;

const AFFIX: Record<Variant, string> = {
  download: "↓",
  cta: "→",
  solid: "→",
};

const VARIANT_CLASSES: Record<Variant, string> = {
  download:
    "btn-prog text-cream/80 border-cream/60 hover:text-ink hover:border-accent",
  cta: "btn-prog text-cream border-cream/60 hover:text-ink hover:border-accent",
  solid:
    "border-accent bg-accent text-ink hover:bg-transparent hover:text-accent",
};

export function Button({
  href = "#",
  label = "Download CV",
  className = "",
  variant = "download",
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        "relative inline-flex items-center gap-2.5 overflow-hidden border px-4 py-2.5 font-mono text-xs tracking-widest uppercase transition-colors duration-300",
        VARIANT_CLASSES[variant],
        className,
      )}
      href={href}
      {...(variant === "download" ? { download: true } : {})}
      {...props}
    >
      <span className="z-2">{label}</span>
      <span className="z-2" aria-hidden="true">
        {AFFIX[variant]}
      </span>
    </a>
  );
}
