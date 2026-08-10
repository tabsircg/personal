import type { Testimonial } from "@tabsircg/schemas/portfolio";

import { NavLink } from "../ui/nav-link";
import { BlockQuote } from "../ui/BlockQuote";
import { RichText } from "../ui/rich-text";

const STAR_PATH =
  "M12 2.6l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.06l-5.7 3-1.09-6.35-4.62-4.5 6.38-.93z";

function Star({ fill }: { fill: number }) {
  return (
    <span className="relative inline-block size-[1em] shrink-0">
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="absolute inset-0 size-full text-line"
      >
        <path d={STAR_PATH} />
      </svg>
      {fill > 0 && (
        <span
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${fill * 100}%` }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="absolute inset-0 size-[1em] max-w-none text-accent"
          >
            <path d={STAR_PATH} />
          </svg>
        </span>
      )}
    </span>
  );
}

export function Endorsement({
  testimonial,
}: {
  testimonial: Testimonial | undefined;
}) {
  if (!testimonial) return null;

  return (
    <section
      id="endorsement"
      data-reveal
      className="page-shell grid grid-cols-[1fr_2fr] gap-10 border-y border-line items-center max-md:gap-16 max-md:grid-cols-1 max-sm:justify-items-center"
      aria-label={`Client testimonial from ${testimonial.name}${testimonial.company ? ` at ${testimonial.company}` : ""}`}
    >
      <aside className="flex flex-col gap-6 pt-2">
        <div className="flex items-center gap-4">
          <div className="inline-flex gap-1.5 text-h4" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} fill={Math.min(1, Math.max(0, testimonial.rating - i))} />
            ))}
          </div>
          <span className="font-serif text-h3 italic leading-none tracking-tight text-cream">
            {testimonial.rating.toFixed(1)}
          </span>
        </div>

        <NavLink href="https://www.upwork.com/freelancers/tabsircg" underline>
          <span>Verified on Upwork</span>
        </NavLink>
      </aside>

      <BlockQuote
        author={testimonial.name}
        authorAvatar={testimonial.avatar}
        company={testimonial.company}
      >
        <RichText text={testimonial.text} />
      </BlockQuote>
    </section>
  );
}
