import type { CSSProperties } from "hono/jsx";

export const cssVars = (vars: Record<`--${string}`, string | number>) =>
  Object.fromEntries(
    Object.entries(vars).map(([name, value]) => [name, String(value)]),
  ) as CSSProperties;
