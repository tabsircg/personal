import { Fragment } from "react";
import type { SkillGroup } from "@tabsircg/schemas/portfolio";
import { H2, H3 } from "../ui/H2";
import { RichText } from "../ui/rich-text";
import { cn } from "@/lib/utils";

const GROUP_NOTES: Record<string, string> = {
  Frontend:
    "Components that survive contact with real data — App Router, server components, and CSS I can still read six months later.",
  Backend:
    "REST that stays boring. Auth I have written enough times to distrust, and schemas that reject bad input long before it reaches a database.",
  "Data & Infra":
    "Postgres when the shape is known, Mongo when it isn't. Redis for what shouldn't be recomputed twice, Docker so it runs the same on your machine.",
  "Integrations & AI":
    "Stripe billing, the Facebook Graph API, LLM calls that fail gracefully. Most of the work is the seam between two systems never built to meet.",
};

const ALSO_ON_HAND = [
  "Tiptap",
  "ProseMirror",
  "Firestore",
  "Cloudflare R2",
  "Cloudflare Workers",
  "Tinybird",
  "Vitest",
  "Zustand",
  "SWR",
  "Turbopack",
  "Vercel",
  "MCP",
  "pnpm",
];

export function Stack({ groups }: { groups: SkillGroup[] }) {
  if (groups.length === 0) return null;

  return (
    <section id="stack" className="page-shell flex flex-col gap-12">
      <header className="flex items-end justify-between gap-10">
        <H2>
          The tools I lean on <em className="text-accent italic">most days.</em>
        </H2>
        <span className="hidden shrink-0 pb-1 font-mono text-xs tracking-widest text-muted lg:block">
          No frameworks worshipped.
        </span>
      </header>

      <div data-reveal-stagger className="border-t border-line">
        {groups.map((cat, i) => (
          <article
            key={cat.title + i}
            style={{ "--i": i } as React.CSSProperties}
            className="group grid gap-x-10 gap-y-5 border-b border-line py-8 transition-colors duration-500 hover:bg-accent/2 lg:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,0.92fr)] lg:items-baseline lg:py-10"
          >
            <span
              aria-hidden
              className="h-serif -mb-1 select-none text-[clamp(2.5rem,3.6vw,3.5rem)] leading-[0.8] text-cream/15 tabular-nums transition-colors duration-500 group-hover:text-accent/40 lg:mb-0"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <H3
              variant="serif"
              className="transition-colors duration-500 group-hover:text-accent"
            >
              <RichText text={cat.title} />
            </H3>

            <ul className="font-mono text-[15px] leading-[2] text-cream-2 max-lg:text-[13px] lg:col-span-2 lg:col-start-2 lg:row-start-2">
              {cat.skills.map(({ name }, j) => (
                <Fragment key={name + j}>
                  <li className="inline whitespace-nowrap transition-colors duration-300 after:ml-2.5 after:text-muted-2 after:content-['·'] last:after:content-none hover:text-accent">
                    <RichText text={name} />
                  </li>
                  {j < cat.skills.length - 1 ? " " : null}
                </Fragment>
              ))}
            </ul>

            {GROUP_NOTES[cat.title] && (
              <p className="max-w-[46ch] text-[clamp(14.5px,1.05vw,16.5px)] leading-[1.65] text-muted lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:justify-self-end">
                {GROUP_NOTES[cat.title]}
              </p>
            )}
          </article>
        ))}
      </div>

      <div data-reveal className="flex flex-col items-center gap-8 pt-4">
        <span aria-hidden className="flex items-center gap-3.5">
          <span className="h-px w-24 bg-linear-to-r from-transparent to-muted-2/45" />
          <span className="size-1.5 rotate-45 bg-accent/60" />
          <span className="h-px w-24 bg-linear-to-l from-transparent to-muted-2/45" />
        </span>

        <p className="max-w-[104ch] text-center font-mono text-xs leading-[2.1] tracking-wide text-muted-2 max-lg:text-xxs">
          <span className="mr-2.5 tracking-widest text-muted uppercase">
            Also on hand
          </span>
          {ALSO_ON_HAND.map((tool, i) => (
            <Fragment key={tool}>
              <span
                className={cn(
                  "whitespace-nowrap",
                  i < ALSO_ON_HAND.length - 1 &&
                    "after:ml-2.5 after:text-muted-2/70 after:content-['·']",
                )}
              >
                {tool}
              </span>
              {i < ALSO_ON_HAND.length - 1 ? " " : null}
            </Fragment>
          ))}
        </p>

        <p className="max-w-[60ch] text-center font-serif text-[15px] leading-[1.6] text-balance text-muted-2 italic max-lg:text-sm">
          This page is set in Instrument Serif and JetBrains Mono, built with
          Next.js, and deployed on Vercel.
        </p>
      </div>
    </section>
  );
}
