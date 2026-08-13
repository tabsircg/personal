export type Symptom = {
  nameA: string;
  nameB: string;
  quote: string;
  gain: string;
  items: string[];
  time: string;
  price: string;
  subj: string;
  faq: Array<{ q: string; tag: string; a: string; d1: string; d2: string }>;
};

export const SYMPTOMS: Symptom[] = [
  {
    nameA: "SAAS & MVP",
    nameB: "PRODUCT BUILDS",
    quote: "“We've been two weeks from launch since March.”",
    gain: "You end up with a product real users can pay for — not another demo. An idea, a Figma file or a stalled repo becomes a deployed Next.js SaaS running on your infrastructure, under your accounts.",
    items: [
      "DATA MODEL & TYPED API",
      "AUTH, ROLES & STRIPE BILLING",
      "ADMIN PANEL YOU CAN RUN",
      "CI/CD, STAGING & PROD",
      "ERROR TRACKING + ALERTS",
      "HANDOVER DOC & WALKTHROUGH",
    ],
    time: "4–8 WEEKS",
    price: "$6,000",
    subj: "SaaS / MVP build",
    faq: [
      {
        q: "We already have a half-built app. Do you start over?",
        tag: "SCOPE",
        a: "Almost never. I read the repo before quoting and tell you what is worth keeping, what needs rewriting and what each costs — in writing, before anyone touches main.",
        d1: "REPO READ BEFORE THE QUOTE",
        d2: "KEEP / REWRITE CALL PER AREA",
      },
      {
        q: "Isn't one developer a risk for something this size?",
        tag: "RISK",
        a: "Everything lands in your repo, your cloud and your Stripe from day one, documented as it ships. If I vanish, the next developer reads the handover doc and keeps going.",
        d1: "YOUR ACCOUNTS FROM DAY ONE",
        d2: "HANDOVER DOC + RECORDED WALKTHROUGH",
      },
      {
        q: "What if the scope changes halfway through?",
        tag: "MONEY",
        a: "It usually does. New work is priced as a short written addendum before I build it, so the final invoice is a number you already approved.",
        d1: "FIXED PRICE PER MILESTONE",
        d2: "NO RETAINER LOCK-IN",
      },
      {
        q: "How much of our time does this take?",
        tag: "CADENCE",
        a: "One 30-minute call a week and quick answers when I'm blocked. Every Friday you get a deployed preview link instead of a status email.",
        d1: "30 MINUTES A WEEK",
        d2: "FRIDAY PREVIEW LINK",
      },
    ],
  },
  {
    nameA: "INTERFACES",
    nameB: "& MOTION",
    quote: "“It works, but next to our competitor it feels cheap.”",
    gain: "You stop losing signups to a better-looking rival. Pixel-faithful Figma-to-React, plus the motion layer that makes software feel expensive — fast on a mid-range Android, not just your laptop.",
    items: [
      "FIGMA → REACT, PIXEL-FAITHFUL",
      "DOCUMENTED COMPONENT LIBRARY",
      "360PX → ULTRAWIDE",
      "60FPS MOTION BUDGET",
      "WCAG 2.2 AA CONTRAST & FOCUS",
      "CORE WEB VITALS IN GREEN",
    ],
    time: "2–4 WEEKS",
    price: "$3,500",
    subj: "Interface & motion work",
    faq: [
      {
        q: "Our designer left — can you work from what we have?",
        tag: "SOURCE",
        a: "Yes. Figma, a Sketch export, or just the live site and screenshots. Where the source is missing states, I design them and get them approved before building.",
        d1: "FIGMA / SKETCH / LIVE SITE",
        d2: "MISSING STATES DESIGNED, THEN APPROVED",
      },
      {
        q: "Will it still feel fast on a cheap Android phone?",
        tag: "SPEED",
        a: "That's the device I test on, not my laptop. Motion runs inside a 60fps budget and Core Web Vitals are measured throttled before handover.",
        d1: "60FPS MOTION BUDGET",
        d2: "CWV MEASURED ON THROTTLED MOBILE",
      },
      {
        q: "Do we get components, or just the pages?",
        tag: "HANDOFF",
        a: "A documented component library in your repo — named, typed, every state built — so your team ships the next ten screens without me.",
        d1: "TYPED + DOCUMENTED LIBRARY",
        d2: "360PX → ULTRAWIDE",
      },
      {
        q: "Can you match our brand without a design system?",
        tag: "SYSTEM",
        a: "I derive one as I go: type scale, spacing, colour roles and motion rules, written into the repo so the next screen doesn't drift.",
        d1: "TOKENS WRITTEN DOWN",
        d2: "WCAG 2.2 AA CONTRAST + FOCUS",
      },
    ],
  },
  {
    nameA: "AI AUTOMATION",
    nameB: "& INTEGRATIONS",
    quote: "“Two people spend every morning copy-pasting between tools.”",
    gain: "You get those mornings back. The manual work between your tools moves to an LLM pipeline that logs every decision, asks a human when it isn't sure, and pages you when it fails instead of failing quietly.",
    items: [
      "LLM WORKFLOWS ON YOUR DATA",
      "DOCUMENT & SUPPORT TRIAGE",
      "META GRAPH + STRIPE PIPELINES",
      "IDEMPOTENT WEBHOOKS, RETRIES",
      "HUMAN APPROVAL STEPS",
      "COST CEILING PER RUN",
    ],
    time: "1–3 WEEKS",
    price: "$2,500",
    subj: "AI automation / integration",
    faq: [
      {
        q: "Where does our data actually go?",
        tag: "DATA",
        a: "Into your accounts, through API keys you own, with training opt-out on by default. Every place data leaves your infrastructure is written down before it runs in production.",
        d1: "YOUR KEYS, YOUR STORAGE",
        d2: "TRAINING OPT-OUT BY DEFAULT",
      },
      {
        q: "What happens when the model gets it wrong?",
        tag: "TRUST",
        a: "Anything touching money or a customer stops for a human. Every run is logged with its inputs and output, so a bad answer is replayable instead of a mystery.",
        d1: "HUMAN APPROVAL ON MONEY PATHS",
        d2: "FULL RUN LOGS, REPLAYABLE",
      },
      {
        q: "Will it break when a tool changes its API?",
        tag: "UPKEEP",
        a: "Integrations are versioned, idempotent and retried, and they page you when a provider changes shape. Loud failure beats work silently skipped.",
        d1: "IDEMPOTENT + RETRIED",
        d2: "ALERTS ON PROVIDER DRIFT",
      },
      {
        q: "How do we know what it costs to run?",
        tag: "COST",
        a: "Each workflow gets a cost ceiling per run and a dashboard of spend against work done, so the saving is a number you can check rather than a promise.",
        d1: "COST CEILING PER RUN",
        d2: "SPEND VS WORK DASHBOARD",
      },
    ],
  },
  {
    nameA: "AUDITS",
    nameB: "& RESCUES",
    quote: "“The only person who understood the codebase left in April.”",
    gain: "You get your own codebase back in writing: what is solid, what is rotting, what it costs to fix. A week of forensic reading, then a costed roadmap any developer — me or yours — can execute.",
    items: [
      "FORENSIC READ OF THE REPO",
      "CORE WEB VITALS & BUNDLE WEIGHT",
      "SECURITY & DEPENDENCY RISK",
      "ACCESSIBILITY PASS",
      "KEEP / REWRITE VERDICT",
      "COSTED FIX ROADMAP",
    ],
    time: "3–5 DAYS",
    price: "$900",
    subj: "Audit / rescue",
    faq: [
      {
        q: "Can you read a codebase cold, with nobody left to ask?",
        tag: "COLD READ",
        a: "That's the job. I work from the repo, the deploy config and the database; what the code can't answer goes in the report as a risk, not a guess.",
        d1: "REPO + INFRA + DATABASE",
        d2: "OPEN QUESTIONS LISTED AS RISKS",
      },
      {
        q: "Do you rewrite it, or just tell us it's bad?",
        tag: "VERDICT",
        a: "Neither alone. Every area gets a keep / refactor / rewrite call with a cost and a reason, so you can argue with the reasoning instead of a vibe.",
        d1: "PER-AREA VERDICT",
        d2: "COST AGAINST EACH FIX",
      },
      {
        q: "Can our own developers execute the roadmap?",
        tag: "OWNERSHIP",
        a: "It's written for them: ordered, costed, risky items flagged. Hiring me for the fixes is an option, not the point of the document.",
        d1: "ORDERED + COSTED ROADMAP",
        d2: "NO LOCK-IN",
      },
      {
        q: "How fast do we know if it's salvageable?",
        tag: "SPEED",
        a: "Three to five days for the full read. If it is structurally doomed you hear that on day two, not at the end of the week.",
        d1: "3–5 DAYS END TO END",
        d2: "EARLY WARNING ON DAY TWO",
      },
    ],
  },
];
