import { H2, H3 } from "@/components/ui/H2";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Detail =
  | { kind: "prose"; text: string }
  | { kind: "parts"; items: string[] };

type Scope = {
  duration: string;
  situation: string;
  titleClass: string;
  lengthRatio: number;
  anchor: "top" | "center" | "bottom";
  detail: Detail;
};

const SCOPES: Scope[] = [
  {
    duration: "Days to a few weeks",
    situation: "Two systems that won't talk.",
    titleClass: "text-[clamp(1.35rem,1.9vw,1.8rem)] max-lg:text-[1.4rem]",
    lengthRatio: 0.34,
    anchor: "top",
    detail: {
      kind: "parts",
      items: ["Stripe", "Graph API", "Webhooks", "Automation", "Dashboards"],
    },
  },
  {
    duration: "2–8 weeks, part-time",
    situation: "A codebase and no time.",
    titleClass: "text-[clamp(1.6rem,2.5vw,2.4rem)] max-lg:text-[1.75rem]",
    lengthRatio: 0.62,
    anchor: "center",
    detail: {
      kind: "prose",
      text: "I learn how it is built, then ship features. No rewrite as step one.",
    },
  },
  {
    duration: "6 weeks to 10 months",
    situation: "An idea and an empty repo.",
    titleClass: "text-[clamp(1.95rem,3.3vw,3.05rem)] max-lg:text-[2.1rem]",
    lengthRatio: 1,
    anchor: "bottom",
    detail: {
      kind: "prose",
      text: "Schema, auth, payments, deploy. You end up owning something that runs.",
    },
  },
];

function ScopeDetail({ detail }: { detail: Detail }) {
  if (detail.kind === "prose") {
    return (
      <p className="max-w-[34ch] text-[15.5px] leading-[1.65] text-cream-2/70">
        {detail.text}
      </p>
    );
  }

  return (
    <p className="scope-parts">
      {detail.items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </p>
  );
}

export function Services() {
  return (
    <section id="services" className="page-shell flex flex-col gap-10">
      <header className="flex items-end justify-between gap-10">
        <H2>
          What do you have <em>right now?</em>
        </H2>
        <span className="hidden shrink-0 pb-1 font-mono text-xs tracking-widest text-muted lg:block">
          Left to right: days to months.
        </span>
      </header>

      <div data-reveal className="scope-plate">
        <div className="scope-grid">
          {SCOPES.map((scope) => (
            <article
              key={scope.situation}
              className="scope-pane"
              data-anchor={scope.anchor}
              style={
                { "--length-ratio": scope.lengthRatio } as React.CSSProperties
              }
            >
              <p className="scope-duration">{scope.duration}</p>
              <span aria-hidden className="scope-gauge" />

              <div className="scope-copy flex flex-col gap-4">
                <H3
                  variant="serif"
                  className={cn("scope-title text-balance", scope.titleClass)}
                >
                  {scope.situation}
                </H3>

                <ScopeDetail detail={scope.detail} />
              </div>
            </article>
          ))}
        </div>

        <div className="scope-foot">
          <p className="font-serif text-[15px] text-muted italic">
            Most of these start as a two-line email.
          </p>
          <Button
            variant="cta"
            href="#contact"
            label="Tell me what you have"
            className="max-sm:w-full max-sm:justify-center"
          />
        </div>
      </div>
    </section>
  );
}
