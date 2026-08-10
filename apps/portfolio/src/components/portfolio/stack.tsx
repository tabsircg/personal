import { Fragment } from "react";
import type { SkillGroup } from "@tabsircg/schemas/portfolio";
import { H2, H3 } from "../ui/H2";
import { RichText } from "../ui/rich-text";
import { cn } from "@/lib/utils";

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

      <div
        data-reveal-stagger
        className="grid grid-cols-2 gap-x-10 border-t border-line"
      >
        {groups.map((cat, i) => (
          <article
            key={cat.title + i}
            style={{ "--i": i } as React.CSSProperties}
            className="stack-group group relative flex flex-col gap-5 border-b border-line py-8 lg:py-10"
          >
            <div className="flex items-baseline gap-4">
              <span
                aria-hidden
                className="stack-no face-serif select-none text-h2 leading-[0.8] tabular-nums"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <H3
                variant="serif"
                className="transition-colors duration-500 group-hover:text-accent"
              >
                <RichText text={cat.title} />
              </H3>
            </div>

            <ul className="flex flex-wrap gap-2.5">
              {cat.skills.map(({ name, icon }, j) => (
                <li
                  key={name + j}
                  className="inline-flex items-center gap-2 rounded-plate border border-line px-3 py-1.5 font-mono text-micro whitespace-nowrap text-cream-2 transition-colors duration-300 hover:border-accent/45 hover:text-accent"
                >
                  {icon && (
                    <img
                      src={icon}
                      alt=""
                      width={16}
                      height={16}
                      loading="lazy"
                      decoding="async"
                      className="size-4 shrink-0 object-contain"
                    />
                  )}
                  <RichText text={name} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div data-reveal className="flex flex-col items-center gap-8 pt-4">
        <span aria-hidden className="flex items-center gap-3.5">
          <span className="h-px w-24 bg-linear-to-r from-transparent to-muted-2/45" />
          <span className="size-1.5 rotate-45 bg-accent/60" />
          <span className="h-px w-24 bg-linear-to-l from-transparent to-muted-2/45" />
        </span>

        <p className="max-w-[104ch] text-center font-mono text-xs leading-airy tracking-wide text-muted-2 max-lg:text-nano">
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
      </div>
    </section>
  );
}
