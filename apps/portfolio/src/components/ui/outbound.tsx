import Link from "next/link";
import type { ComponentProps } from "react";
import { SITE_URL } from "@/lib/identity";

const OUTBOUND_REL = "nofollow noopener noreferrer";

type LinkProps = ComponentProps<typeof Link>;

export function isOutbound(href: LinkProps["href"]) {
  const url = typeof href === "string" ? href : (href.href ?? "");
  return /^https?:\/\//i.test(url) && !url.startsWith(SITE_URL);
}

export function Outbound({ href, rel, ...rest }: LinkProps) {
  return <Link href={href} rel={isOutbound(href) ? OUTBOUND_REL : rel} {...rest} />;
}
