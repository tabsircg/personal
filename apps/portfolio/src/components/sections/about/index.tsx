import "./about.css";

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

function Leader({
  label,
  body,
  side,
}: Callout & { side: "left" | "right" }) {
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
          How the work actually gets made — and what you can hold me to.
        </p>
      </div>

      <div className="about__figure">
        <div className="about__callouts about__callouts--left">
          {LEFT_CALLOUTS.map((callout) => (
            <Leader key={callout.label} {...callout} side="left" />
          ))}
        </div>

        <div className="about__plateau">
          <div className="about__span-top dim-run">
            <span className="dim-run__span" />
            <span className="dim-run__reading">100+ USERS SERVED</span>
            <span className="dim-run__span" />
          </div>

          <div className="about__frame">
            <img
              src="/headshot.webp"
              alt="Tabsir Ahammed"
              width={536}
              height={798}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about__caption label">
            <span>TABSIR — FULL-STACK DEVELOPER</span>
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
          The job stopped being about code. I build the whole thing — interface
          to database to deploy — and I stay until it{" "}
          <span className="about__mark">survives real users</span>.
        </p>

        <div className="about__sidebar">
          <a className="cta" href="mailto:hello@tabsircg.com">
            START THE CONVERSATION →
          </a>

          <div className="about__social">
            <a className="cta cta--ghost" href="https://github.com/tabsir">
              GITHUB ↗
            </a>
            <a className="cta cta--ghost" href="https://x.com/tabsircg">
              X ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
