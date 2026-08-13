import type { CSSProperties } from "react";
import "./about.css";

type Callout = {
  label: string;
  body: string;
  side: "left" | "right";
  x: number;
  y: number;
  w: number;
  line: number;
};

const CALLOUTS: Callout[] = [
  {
    label: "METHOD",
    body: "Writes the migration before the feature.",
    side: "left",
    x: 314,
    y: 176,
    w: 524,
    line: 150,
  },
  {
    label: "TASTE",
    body: "Prefers boring technology that outlives the hype.",
    side: "left",
    x: 254,
    y: 392,
    w: 584,
    line: 210,
  },
  {
    label: "CADENCE",
    body: "Ships small, ships weekly, never on a Friday.",
    side: "right",
    x: 1262,
    y: 262,
    w: 566,
    line: 178,
  },
  {
    label: "ACCOUNTABILITY",
    body: "Carries the pager for what he builds.",
    side: "right",
    x: 1262,
    y: 504,
    w: 566,
    line: 118,
  },
];

function Leader({ label, body, side, x, y, w, line }: Callout) {
  const geometry = {
    "--x": x,
    "--y": y,
    "--w": w,
    "--line": line,
  } as CSSProperties;

  const text = (
    <div className="leader__text">
      <div className="label">{label}</div>
      <div className="leader__body body">{body}</div>
    </div>
  );

  return (
    <div className={`leader leader--${side}`} style={geometry}>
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
    <section id="about" className="plate artboard about">
      <div className="about__stamp label">
        <span>PLATE III — THE OPERATOR</span>
        <span>ANNOTATED · 1:1 · TABSIRCG.COM</span>
      </div>

      <div className="about__span-top dim-run">
        <span className="dim-run__span" />
        <span className="dim-run__reading">100+ USERS SERVED</span>
        <span className="dim-run__span" />
      </div>

      <div className="about__span-side dim-run dim-run--vertical">
        <span className="dim-run__span" />
        <span className="dim-run__reading">2Y IN PRODUCTION</span>
        <span className="dim-run__span" />
      </div>

      <div className="about__plateau">
        <div className="about__frame">
          <img src="/headshot.webp" alt="Tabsir Ahammed" />
        </div>
        <div className="about__caption label">
          <span>TABSIR — FULL-STACK DEVELOPER</span>
          <span>DHAKA · UTC+6</span>
        </div>
      </div>

      {CALLOUTS.map((callout) => (
        <Leader key={callout.label} {...callout} />
      ))}

      <div className="about__base">
        <p className="about__statement statement">
          Six years in, the job stopped being about code. I build the whole
          thing — interface to database to deploy — and I stay until it{" "}
          <span className="about__mark">survives real users</span>.
        </p>

        <div className="about__sidebar">
          <div className="about__availability label">
            OPEN FOR WORK — Q3 2026
            <br />
            REMOTE-FIRST, ASYNC BY DEFAULT
          </div>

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
