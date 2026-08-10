import Link from "next/link";
import type { Project } from "@tabsircg/schemas/portfolio";
import { cn } from "@/lib/utils";
import { RichText } from "@/components/ui/rich-text";
import { LINK_BG, LINK_ICONS } from "./glyphs";

const FIGURE = /^([^\d]*)([\d][\d.,]*)(.*)$/;

export function WorkMeta({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  return (
    <div data-reveal className={cn("grid delay-200", className)}>
      {projects.map((project, i) => (
        <div
          key={project.title + i}
          data-work-meta-idx={i}
          style={{ "--i": i } as React.CSSProperties}
          className="work-meta grid grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] gap-10 max-lg:gap-5 items-start"
        >
          <div>
            <p className="text-lg max-lg:text-base text-cream-2 opacity-85 text-pretty pr-3 border-l border-accent pl-6 max-lg:pl-0 max-lg:pr-0 max-lg:border-none">
              <span className="mb-3 flex items-baseline gap-1.5 font-mono text-xl tracking-[0.06em] text-cream max-lg:text-lg">
                <span aria-hidden="true">&lt;</span>
                <RichText text={project.role} />
                <span aria-hidden="true">&gt;</span>
              </span>
              <RichText text={project.dek} />
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {project.links.map((l, j) => {
                const className = cn(
                  "group/link inline-flex mt-6 items-center gap-2 px-4 py-2 max-lg:py-1.5 max-lg:px-2.5 max-lg:text-nano border border-line rounded-plate font-mono text-xs tracking-widest uppercase text-cream-2 bg-transparent transition-all duration-250 ease-out hover:border-accent hover:text-accent hover:-translate-y-px",
                  LINK_BG[l.type],
                );
                const inner = (
                  <>
                    <span className="font-mono text-xs text-accent">
                      {LINK_ICONS[l.type] || "→"}
                    </span>
                    <span>
                      <RichText text={l.text} />
                    </span>
                    <span className="opacity-50 transition-[translate,opacity] duration-250 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:opacity-100">
                      ↗
                    </span>
                  </>
                );
                return (
                  <Link key={j} href={l.url} className={className}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-7 pt-3.5 max-lg:gap-5">
            <ul className="flex flex-wrap gap-2 font-mono">
              {project.skills.map((skill, j) => (
                <li
                  key={j}
                  className="rounded-plate border border-line px-2.5 py-1 text-xs max-lg:text-nano leading-none text-muted transition-colors hover:text-accent/70 hover:border-accent/50"
                >
                  <RichText text={skill} />
                </li>
              ))}
            </ul>

            {project.metrics.length > 0 && (
              <ul className="flex flex-wrap border-t border-line pt-6 max-lg:pt-5">
                {project.metrics.map((m, j) => {
                  const [, prefix, figure, suffix] =
                    m.value.match(FIGURE) ?? [];

                  return (
                    <li
                      key={j}
                      className="flex flex-col gap-2 border-l border-line px-7 first:border-l-0 first:pl-0 max-lg:px-5"
                    >
                      <span className="font-serif text-h3 leading-none tracking-tight text-cream tabular-nums">
                        {figure ? (
                          <>
                            {prefix && (
                              <span className="text-[0.55em] text-muted">
                                {prefix}
                              </span>
                            )}
                            {figure}
                            {suffix && (
                              <span className="text-[0.55em] text-muted">
                                {suffix}
                              </span>
                            )}
                          </>
                        ) : (
                          <RichText text={m.value} />
                        )}
                      </span>
                      <span className="label text-muted-2">
                        <RichText text={m.label} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
