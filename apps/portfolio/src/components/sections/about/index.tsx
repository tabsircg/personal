import Link from "next/link";
import { DRAFTS } from "@/lib/contact";
import { PERSON_NAME } from "@/lib/identity";
import "./about.css";

const PORTRAIT_ALT = `${PERSON_NAME} - full-stack developer, Dhaka`;

type Callout = {
  label: string;
  body: string;
};

const LEFT_CALLOUTS: Callout[] = [
  { label: "METHOD", body: "Writes the migration before the feature." },
  {
    label: "TASTE",
    body: "Prefers boring technology that outlives the hype.",
  },
];

const RIGHT_CALLOUTS: Callout[] = [
  { label: "CADENCE", body: "Ships small, ships weekly, never on a Friday." },
  { label: "ACCOUNTABILITY", body: "Carries the pager for what he builds." },
];

function Leader({ label, body, side }: Callout & { side: "left" | "right" }) {
  const text = (
    <div className="leader__text">
      <div className="label">{label}</div>
      <div className="leader__body body">{body}</div>
    </div>
  );

  return (
    <div className={`leader leader--${side}`}>
      {side === "left" ? (
        <>
          {text}
          <span className="leader__line" />
          <span className="leader__dot" />
        </>
      ) : (
        <>
          <span className="leader__dot" />
          <span className="leader__line" />
          {text}
        </>
      )}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="plate about">
      <div className="about__head">
        <h2 className="display">Six years in.</h2>
        <p className="about__dek lead">
          A freelance full-stack developer working solo, end to end. How the
          work actually gets made - and what you can hold me to.
        </p>
      </div>

      <div className="about__figure">
        <div className="about__callouts about__callouts--left">
          {LEFT_CALLOUTS.map((callout) => (
            <Leader key={callout.label} {...callout} side="left" />
          ))}
        </div>

        <div className="about__plateau">
          <div className="about__frame">
            <img
              src="/headshot.webp"
              alt={PORTRAIT_ALT}
              width={536}
              height={798}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about__caption label">
            <span>TABSIR - FULL-STACK DEVELOPER</span>
            <span>DHAKA · UTC+6</span>
          </div>
        </div>

        <div className="about__span-side dim-run dim-run--vertical">
          <span className="dim-run__span" />
          <span className="dim-run__reading">2Y IN PRODUCTION</span>
          <span className="dim-run__span" />
        </div>

        <div className="about__callouts about__callouts--right">
          {RIGHT_CALLOUTS.map((callout) => (
            <Leader key={callout.label} {...callout} side="right" />
          ))}
        </div>
      </div>

      <div className="about__base">
        <p className="about__statement statement">
          The job stopped being about code. I build the whole SaaS - interface
          to database to deploy - and I stay until it{" "}
          <span className="about__mark">survives real users</span>.
        </p>

        <div className="about__sidebar">
          <Link
            className="cta"
            href={DRAFTS.about}
            data-cgd-goal="contact_email"
            data-cgd-goal-source="about"
          >
            START THE CONVERSATION →
          </Link>
        </div>
      </div>
    </section>
  );
}
