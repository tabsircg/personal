import type { JSX } from "hono/jsx";

type TurnLinkProps = JSX.IntrinsicElements["a"] & { href: string };

export function TurnLink(props: TurnLinkProps) {
  return <a data-turn {...props} />;
}
