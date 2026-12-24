"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useTurnTo } from "./page-turn";

type TurnLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

const opensElsewhere = (event: MouseEvent) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

export function TurnLink({ href, onClick, ...rest }: TurnLinkProps) {
  const turnTo = useTurnTo();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || opensElsewhere(event)) return;
    event.preventDefault();
    turnTo(href);
  };

  return <Link href={href} scroll={false} onClick={handleClick} {...rest} />;
}
