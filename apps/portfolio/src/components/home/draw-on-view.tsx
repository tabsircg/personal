import type { Child } from "hono/jsx";

interface DrawOnViewProps {
  className: string;
  children?: Child;
}

export function DrawOnView({ className, children }: DrawOnViewProps) {
  return (
    <div className={className} data-draw-on-view>
      {children}
    </div>
  );
}
