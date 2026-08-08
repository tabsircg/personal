import type { SkillGroup } from "@tabsircg/schemas/portfolio";
import { H2, H3 } from "../ui/H2";
import { RichText } from "../ui/rich-text";

export function Stack({ groups }: { groups: SkillGroup[] }) {
  return (
    <section id="stack" className="page-shell flex flex-col gap-9">
      <header className="flex items-end justify-between gap-10">
        <H2>
          The tools I lean on <em className="text-accent italic">most days.</em>
        </H2>
        <span className="hidden font-mono text-xs tracking-widest text-muted lg:block">
          No frameworks worshipped.
        </span>
      </header>

      <div
        data-reveal-stagger
        className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] border-t border-l border-line"
      >
        {groups.map((cat, i) => (
          <div
            key={cat.title + i}
            style={{ "--i": i } as React.CSSProperties}
            className="border-r border-b border-line px-6 py-5 transition-[background] hover:bg-accent/3"
          >
            <H3 className="mb-3.5 flex items-center gap-3 text-accent after:h-px after:flex-1 after:bg-line after:content-['']">
              {String(i + 1).padStart(2, "0")} · <RichText text={cat.title} />
            </H3>
            <ul className="flex flex-col gap-2 font-mono text-sm text-cream-2 max-lg:text-xs">
              {cat.skills.map(({ name }, j) => (
                <li
                  key={name + j}
                  className="transition-colors duration-200 hover:text-accent"
                >
                  <RichText text={name} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
