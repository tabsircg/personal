import { Outbound } from "@/components/home/outbound";
import { PenMark } from "./pen-mark";

export interface Live {
  label: string;
  href: string;
}

interface LiveLinkProps {
  id: string;
  live: Live;
  name?: string;
}

export function LiveLink({ id, live, name }: LiveLinkProps) {
  return (
    <Outbound className="home__live" href={live.href}>
      {name ? <span className="home__liveName">{name}</span> : null}{" "}
      <span className="home__hint">
        {live.label}
        <PenMark id={`${id}-arrow`} shape="arrow" />
      </span>
    </Outbound>
  );
}
