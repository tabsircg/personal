import type { HeroStat } from "@tabsircg/schemas/portfolio";
import { cn } from "@/lib/utils";
import { RichText, splitAccent } from "@/components/ui/rich-text";
import { NavLink } from "../ui/nav-link";

const desc = `I built a Facebook scheduling platform that's been live a year —
real users, real payments, hundreds of pages, ::built solo.::
React and Node, plus the reliability work most people skip.`;

const HEADLINE = [
  { text: "I ship things that", accent: false },
  { text: "stay shipped.", accent: true },
];

export function Hero({ stats }: { stats: HeroStat[] }) {
  let w = 0;
  let sw = 0;

  return (
    <section
      id="hero"
      className="page-shell flex min-h-dvh flex-col justify-center gap-[clamp(1.25rem,3.2vh,3.5rem)] overflow-hidden pt-[clamp(6rem,12vh,9rem)] z-50"
    >
      <div className="hero-rail label text-muted">
        <span>(00) — Intro</span>
      </div>

      <h1 data-hero-rise className="hero-title face-serif m-0 text-cream">
        {HEADLINE.map((line, li) => (
          <span
            key={li}
            className={cn("block", line.accent && "italic text-accent")}
          >
            {line.text.split(" ").map((word) => {
              const i = w++;
              return (
                <span key={i} className="word">
                  <span style={{ "--i": i } as React.CSSProperties}>{word}</span>
                </span>
              );
            })}
          </span>
        ))}
      </h1>

      <div className="hero-lede">
        <p data-reveal-words className="max-w-[52ch] text-body text-cream-2">
          {splitAccent(desc).flatMap((seg) =>
            seg.text
              .split(" ")
              .filter(Boolean)
              .map((word) => {
                const i = sw++;
                return (
                  <span
                    key={i}
                    className="word"
                    style={{ "--word-i": i } as React.CSSProperties}
                  >
                    {seg.accent ? (
                      <em className="text-accent italic">{word}</em>
                    ) : (
                      word
                    )}
                  </span>
                );
              }),
          )}
        </p>

        <div
          className="flex flex-wrap items-center gap-7 opacity-0 animate-fade-in"
          style={{ animationDelay: "400ms" }}
        >
          <a
            href="#work"
            className={cn(
              "group inline-flex items-center gap-2.5 pl-6 pr-4 py-4 max-lg:pl-4 max-lg:pr-2.5 max-lg:text-nano max-lg:py-3",
              "bg-accent text-ink border border-accent rounded-plate",
              "font-mono text-xs tracking-widest uppercase",
              "transition-[background,color] duration-300",
              "hover:bg-transparent hover:text-accent",
            )}
          >
            <span>See the work</span>
            <span
              aria-hidden="true"
              className="inline-block w-[1ch] text-center transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </a>
          <NavLink href="#contact" underline className="max-lg:text-nano">
            Start a project
          </NavLink>
        </div>
      </div>

      {stats.length > 0 && (
        <ul
          className="metric-band border-t border-line pt-8 opacity-0 animate-fade-in"
          style={{ animationDelay: "600ms" }}
        >
          {stats.map((stat, i) => (
            <li key={stat.label + i} className="flex flex-col gap-2">
              <span className="font-serif text-h3 leading-none tracking-tight text-cream tabular-nums">
                <RichText text={stat.value} />
              </span>
              <span className="label text-muted-2">
                <RichText text={stat.label} />
              </span>
            </li>
          ))}
        </ul>
      )}

      <span className="font-mono text-xs uppercase opacity-75">↓ Scroll</span>
    </section>
  );
}
