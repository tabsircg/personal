import { Fragment } from "react";
import { H2 } from "@/components/ui/H2";

type Symptom = {
  quote: string;
  label: string;
  target: string;
};

type Offer = {
  id: string;
  title: string;
  desc: string;
  duration: string;
  rate: string;
};

const SYMPTOMS: Symptom[] = [
  {
    quote: "We've been two weeks from launch since March.",
    label: "SaaS & MVP builds",
    target: "svc-saas",
  },
  {
    quote: "It works, but next to our competitor it feels cheap.",
    label: "Interfaces & motion",
    target: "svc-interfaces",
  },
  {
    quote: "Two people spend every morning copy-pasting between tools.",
    label: "AI automation",
    target: "svc-automation",
  },
  {
    quote: "The only person who understood the codebase left in April.",
    label: "Audits & rescues",
    target: "svc-audits",
  },
];

const OFFERS: Offer[] = [
  {
    id: "svc-saas",
    title: "SaaS & MVP product builds",
    desc: "An idea, a Figma file or a stalled repo becomes a deployed SaaS product: data model, typed API, auth and billing, admin panel, CI/CD, staging and prod, handover doc.",
    duration: "4-8 weeks",
    rate: "from $6,000",
  },
  {
    id: "svc-interfaces",
    title: "Interfaces & motion",
    desc: "Pixel-faithful Figma-to-code plus the motion layer that makes a product feel expensive. Documented components, 360px to ultrawide, a 60fps budget, WCAG 2.2 AA.",
    duration: "2-4 weeks",
    rate: "from $3,500",
  },
  {
    id: "svc-automation",
    title: "AI automation & integrations",
    desc: "The manual work between your tools, handed to a machine: LLM workflows, document and support triage, Meta Graph API pipelines, Stripe billing, idempotent webhooks with retries and alerts.",
    duration: "1-3 weeks",
    rate: "from $2,500",
  },
  {
    id: "svc-audits",
    title: "Audits, performance & rescues",
    desc: "A week of forensic reading, then a written verdict: Core Web Vitals, bundle weight, security, accessibility, dependency risk - and a costed fix roadmap you can hand to anyone.",
    duration: "3-5 days",
    rate: "from $900",
  },
];

const GUARANTEES = [
  {
    title: "Reply within 12 hours",
    body: "Every enquiry, weekdays. A scope and a fixed price in writing within 48 hours.",
  },
  {
    title: "30 days of bug cover",
    body: "After handover, anything I broke I fix. Free, no argument about whose fault it was.",
  },
  {
    title: "First milestone, refundable",
    body: "If the first delivery isn't what we agreed, you get that payment back and keep the code.",
  },
];

const FAQ = [
  {
    question: "\"We already have a half-built app.\"",
    answer:
      "Most of my work starts mid-flight. I read the repo first and tell you honestly what's worth keeping - and what's cheaper to rewrite than to nurse along.",
  },
  {
    question: "\"Isn't one person a risk?\"",
    answer:
      "Everything ships to your repo and your accounts from day one, documented as we go. Nothing is hostage to me being around.",
  },
  {
    question: "\"What if scope changes?\"",
    answer:
      "It always does. Changes get priced as a small addendum before I build them - never as a surprise on the invoice.",
  },
  {
    question: "\"How involved do we need to be?\"",
    answer:
      "One 30-minute call a week and quick answers in Slack. You get a deployed preview link every Friday, not a status email.",
  },
];

export function Services() {
  return (
    <section id="services" className="page-shell">
      <div className="svc-inner">
        <div className="svc-head">
          <div data-reveal className="svc-rail label text-muted">
            <span>(03) - Services</span>
            <span>Fixed scope or retainer</span>
          </div>

          <H2 data-reveal className="max-w-[20ch]">
            Which of these did you say out loud <em>this week?</em>
          </H2>

          <div data-reveal className="svc-quotes">
            {SYMPTOMS.map((symptom) => (
              <a
                key={symptom.target}
                href={`#${symptom.target}`}
                className="svc-quote"
              >
                <p className="face-serif text-h4 italic text-balance">
                  {symptom.quote}
                </p>
                <span className="svc-quote-link label">→ {symptom.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div data-reveal className="svc-table">
          {OFFERS.map((offer) => (
            <article key={offer.id} id={offer.id} className="svc-row">
              <h3 className="svc-row-title face-sans text-h4 font-bold text-cream text-balance">
                {offer.title}
              </h3>

              <p className="face-mono text-meta leading-prose text-muted">
                {offer.desc}
              </p>

              <div className="svc-row-rate face-mono text-meta">
                <span className="text-cream">{offer.duration}</span>
                <span className="text-muted">{offer.rate}</span>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="svc-panel">
          <span className="svc-panel-notch svc-panel-notch-start label text-muted">
            In writing, every engagement
          </span>
          <span className="svc-panel-notch svc-panel-notch-end label text-muted">
            No retainer lock-in
          </span>

          <div className="svc-panel-grid">
            {GUARANTEES.map((item, index) => (
              <Fragment key={item.title}>
                {index > 0 && (
                  <span className="svc-panel-rule" aria-hidden="true">
                    <span className="svc-panel-diamond" />
                  </span>
                )}
                <div className="svc-guarantee">
                  <span className="svc-guarantee-title face-mono text-meta font-bold text-cream">
                    {item.title}
                  </span>
                  <span className="face-mono text-micro leading-prose text-muted">
                    {item.body}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        <div data-reveal className="svc-faq">
          <div className="svc-faq-rail">
            <span className="label text-muted">Before you ask</span>
            <span className="label text-muted-2">Hover to open</span>
          </div>

          <div className="svc-faq-list">
            {FAQ.map((item) => (
              <div key={item.question} tabIndex={0} className="svc-faq-item">
                <span className="svc-faq-wipe" aria-hidden="true" />

                <div className="svc-faq-head">
                  <span className="svc-faq-q face-sans text-body font-bold text-cream">
                    {item.question}
                  </span>
                  <span className="svc-faq-mark" aria-hidden="true" />
                </div>

                <div className="svc-faq-answer">
                  <div className="svc-faq-clip">
                    <p className="svc-faq-text face-mono text-meta leading-prose text-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="svc-foot">
          <p className="face-serif text-lead italic text-muted">
            Said something not on this wall?{" "}
            <a href="#contact" className="svc-foot-link">
              Tell me the symptom.
            </a>
          </p>
          <span className="label text-muted">4h overlap with US &amp; EU</span>
        </div>
      </div>
    </section>
  );
}
