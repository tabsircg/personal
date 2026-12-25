import type { JSX } from "hono/jsx";
import { SITE_URL } from "@/lib/identity";

const OUTBOUND_REL = "nofollow noopener noreferrer";

type OutboundProps = JSX.IntrinsicElements["a"] & { href: string };

const isOutbound = (href: string) =>
  /^https?:\/\//i.test(href) && !href.startsWith(SITE_URL);

export function Outbound({ href, rel, ...rest }: OutboundProps) {
  return (
    <a href={href} rel={isOutbound(href) ? OUTBOUND_REL : rel} {...rest} />
  );
}
