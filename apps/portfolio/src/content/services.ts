export type Symptom = {
  slug: string;
  nameA: string;
  nameB: string;
  quote: string;
  gain: string;
  items: string[];
  time: string;
  price: string;
  subj: string;
  seo: {
    title: string;
    h1: string;
    h1Accent: string;
    lead: string;
    description: string;
    serviceType: string;
    keywords: string[];
  };
  process: Array<{ name: string; detail: string }>;
  faq: Array<{ q: string; a: string; d1: string; d2: string }>;
};

export const SYMPTOMS: Symptom[] = [
  {
    slug: "saas-mvp-development",
    nameA: "SAAS & MVP",
    nameB: "DEVELOPMENT",
    quote: "\"We've been two weeks from launch since March.\"",
    gain: "Custom SaaS development that ends in a product real users can pay for - not another demo. An idea, a Figma file or a stalled repo becomes a deployed Next.js app running on your infrastructure, under your accounts.",
    items: [
      "DATA MODEL & TYPED API",
      "AUTH, ROLES & STRIPE BILLING",
      "ADMIN PANEL YOU CAN RUN",
      "CI/CD, STAGING & PROD",
      "ERROR TRACKING + ALERTS",
      "HANDOVER DOC & WALKTHROUGH",
    ],
    time: "4-8 WEEKS",
    price: "$6,000",
    subj: "SaaS / MVP build",
    seo: {
      title: "MVP Development Company for SaaS Startups",
      h1: "MVP development",
      h1Accent: "that reaches real users.",
      lead: "A one-person MVP development company for founders who need a working SaaS, not a prototype. Fixed price, four to eight weeks, deployed in your accounts.",
      description:
        "SaaS MVP development for startups. A working, billable product in 4-8 weeks: typed API, auth, Stripe, admin panel, CI/CD. Fixed price, no retainer.",
      serviceType: "MVP development",
      keywords: [
        "mvp development company",
        "saas mvp development",
        "startup mvp development",
        "custom saas development",
        "hire next.js developer",
      ],
    },
    process: [
      {
        name: "Read what exists",
        detail:
          "Repo, database and deploy config before any quote. You get a keep, rewrite or start-fresh call per area, with a cost against each.",
      },
      {
        name: "Agree the slice",
        detail:
          "We cut scope to the version that can take money. Anything outside it is written down as a later milestone, not silently dropped.",
      },
      {
        name: "Build in your accounts",
        detail:
          "Your repo, your cloud, your Stripe from day one. A deployed preview link every Friday instead of a status email.",
      },
      {
        name: "Hand it over",
        detail:
          "Handover doc, recorded walkthrough, and thirty days of bug cover. The next developer picks it up without calling me.",
      },
    ],
    faq: [
      {
        q: "We already have a half-built app. Do you start over?",
        a: "Almost never. I read the repo before quoting and tell you what is worth keeping, what needs rewriting and what each costs - in writing, before anyone touches main.",
        d1: "REPO READ BEFORE THE QUOTE",
        d2: "KEEP / REWRITE CALL PER AREA",
      },
      {
        q: "Isn't one freelance developer a risk for a build this size?",
        a: "Everything lands in your repo, your cloud and your Stripe from day one, documented as it ships. If I vanish, the next developer reads the handover doc and keeps going.",
        d1: "YOUR ACCOUNTS FROM DAY ONE",
        d2: "HANDOVER DOC + RECORDED WALKTHROUGH",
      },
      {
        q: "What if the scope changes halfway through?",
        a: "It usually does. New work is priced as a short written addendum before I build it, so the final invoice is a number you already approved.",
        d1: "FIXED PRICE PER MILESTONE",
        d2: "NO RETAINER LOCK-IN",
      },
      {
        q: "How much of our time does this take?",
        a: "One 30-minute call a week and quick answers when I'm blocked. Every Friday you get a deployed preview link instead of a status email.",
        d1: "30 MINUTES A WEEK",
        d2: "FRIDAY PREVIEW LINK",
      },
    ],
  },
  {
    slug: "figma-to-react",
    nameA: "FIGMA TO REACT",
    nameB: "& MOTION",
    quote: "\"It works, but next to our competitor it feels cheap.\"",
    gain: "You stop losing signups to a better-looking rival. Pixel-faithful Figma to React components, plus the motion layer that makes software feel expensive - fast on a mid-range Android, not just your laptop.",
    items: [
      "FIGMA → REACT, PIXEL-FAITHFUL",
      "DOCUMENTED COMPONENT LIBRARY",
      "360PX → ULTRAWIDE",
      "60FPS MOTION BUDGET",
      "WCAG 2.2 AA CONTRAST & FOCUS",
      "CORE WEB VITALS IN GREEN",
    ],
    time: "2-4 WEEKS",
    price: "$3,500",
    subj: "Interface & motion work",
    seo: {
      title: "Figma to React Components, Built by Hand",
      h1: "Figma to React,",
      h1Accent: "without the plugin output.",
      lead: "Converters give you a div soup nobody can maintain. This is a typed, documented React component library that matches the file and survives the next ten screens.",
      description:
        "Figma to React component conversion done by hand: typed, documented, responsive to 360px, WCAG 2.2 AA, Core Web Vitals in green. Fixed price from $3,500.",
      serviceType: "Front-end development",
      keywords: [
        "figma to react component",
        "figma to react code",
        "convert figma to react",
        "react component library",
        "ui implementation service",
      ],
    },
    process: [
      {
        name: "Audit the file",
        detail:
          "I list what the design is missing before quoting: empty states, error states, loading, the breakpoints nobody drew.",
      },
      {
        name: "Set the tokens",
        detail:
          "Type scale, spacing, colour roles and motion rules land in the repo first, so screen ten looks like screen one.",
      },
      {
        name: "Build the components",
        detail:
          "Typed, named, every state built, tested from 360px to ultrawide on a throttled mid-range Android.",
      },
      {
        name: "Prove the numbers",
        detail:
          "Core Web Vitals measured throttled, contrast and focus checked against WCAG 2.2 AA, both reported before handover.",
      },
    ],
    faq: [
      {
        q: "Our designer left - can you work from what we have?",
        a: "Yes. Figma, a Sketch export, or just the live site and screenshots. Where the source is missing states, I design them and get them approved before building.",
        d1: "FIGMA / SKETCH / LIVE SITE",
        d2: "MISSING STATES DESIGNED, THEN APPROVED",
      },
      {
        q: "Will it still feel fast on a cheap Android phone?",
        a: "That's the device I test on, not my laptop. Motion runs inside a 60fps budget and Core Web Vitals are measured throttled before handover.",
        d1: "60FPS MOTION BUDGET",
        d2: "CWV MEASURED ON THROTTLED MOBILE",
      },
      {
        q: "Do we get components, or just the pages?",
        a: "A documented component library in your repo - named, typed, every state built - so your team ships the next ten screens without me.",
        d1: "TYPED + DOCUMENTED LIBRARY",
        d2: "360PX → ULTRAWIDE",
      },
      {
        q: "Can you match our brand without a design system?",
        a: "I derive one as I go: type scale, spacing, colour roles and motion rules, written into the repo so the next screen doesn't drift.",
        d1: "TOKENS WRITTEN DOWN",
        d2: "WCAG 2.2 AA CONTRAST + FOCUS",
      },
    ],
  },
  {
    slug: "ai-workflow-automation",
    nameA: "AI WORKFLOW",
    nameB: "AUTOMATION",
    quote: "\"Two people spend every morning copy-pasting between tools.\"",
    gain: "You get those mornings back. Workflow automation built around an LLM pipeline that logs every decision, asks a human when it isn't sure, and pages you when it fails instead of failing quietly.",
    items: [
      "LLM WORKFLOWS ON YOUR DATA",
      "DOCUMENT & SUPPORT TRIAGE",
      "META GRAPH + STRIPE PIPELINES",
      "IDEMPOTENT WEBHOOKS, RETRIES",
      "HUMAN APPROVAL STEPS",
      "COST CEILING PER RUN",
    ],
    time: "1-3 WEEKS",
    price: "$2,500",
    subj: "AI automation / integration",
    seo: {
      title: "Business Process Automation Consultant, AI Workflows",
      h1: "Automation",
      h1Accent: "that tells you when it fails.",
      lead: "A business process automation consultant who ships the pipeline, not a slide deck. The copy-paste between your tools becomes an LLM workflow with logs, approvals and a cost ceiling.",
      description:
        "A business process automation consultant who ships the pipeline: LLM workflows on your data, human approval on money paths, idempotent webhooks, cost ceiling per run. From $2,500.",
      serviceType: "Business process automation",
      keywords: [
        "business process automation consultant",
        "ai workflow automation",
        "workflow automation services",
        "openai api integration",
        "llm workflow automation",
      ],
    },
    process: [
      {
        name: "Time the manual work",
        detail:
          "We measure what the task actually costs today in hours and errors. That number is what the automation gets judged against.",
      },
      {
        name: "Draw the failure paths",
        detail:
          "Before building, we agree what stops for a human, what retries, and what pages you. Money and customer contact always stop.",
      },
      {
        name: "Ship it behind a ceiling",
        detail:
          "Your API keys, your storage, training opt-out on. Each workflow gets a spend cap per run so cost cannot surprise you.",
      },
      {
        name: "Watch it for a month",
        detail:
          "Full run logs, replayable inputs, alerts when a provider changes shape. Thirty days of cover while it settles.",
      },
    ],
    faq: [
      {
        q: "Where does our data actually go?",
        a: "Into your accounts, through API keys you own, with training opt-out on by default. Every place data leaves your infrastructure is written down before it runs in production.",
        d1: "YOUR KEYS, YOUR STORAGE",
        d2: "TRAINING OPT-OUT BY DEFAULT",
      },
      {
        q: "What happens when the model gets it wrong?",
        a: "Anything touching money or a customer stops for a human. Every run is logged with its inputs and output, so a bad answer is replayable instead of a mystery.",
        d1: "HUMAN APPROVAL ON MONEY PATHS",
        d2: "FULL RUN LOGS, REPLAYABLE",
      },
      {
        q: "Will it break when a tool changes its API?",
        a: "Integrations are versioned, idempotent and retried, and they page you when a provider changes shape. Loud failure beats work silently skipped.",
        d1: "IDEMPOTENT + RETRIED",
        d2: "ALERTS ON PROVIDER DRIFT",
      },
      {
        q: "How is this priced, and what does it cost to run?",
        a: "A fixed fee for the build, no hourly rate and no retainer. Each workflow then gets a cost ceiling per run and a dashboard of spend against work done, so the saving is a number you can check rather than a promise.",
        d1: "COST CEILING PER RUN",
        d2: "SPEND VS WORK DASHBOARD",
      },
    ],
  },
  {
    slug: "code-audit-rescue",
    nameA: "AUDITS",
    nameB: "& RESCUES",
    quote: "\"The only person who understood the codebase left in April.\"",
    gain: "You get your own codebase back in writing: what is solid, what is rotting, what it costs to fix. A week of forensic reading, then a costed roadmap any developer - me or yours - can execute.",
    items: [
      "FORENSIC READ OF THE REPO",
      "CORE WEB VITALS & BUNDLE WEIGHT",
      "SECURITY & DEPENDENCY RISK",
      "ACCESSIBILITY PASS",
      "KEEP / REWRITE VERDICT",
      "COSTED FIX ROADMAP",
    ],
    time: "3-5 DAYS",
    price: "$900",
    subj: "Audit / rescue",
    seo: {
      title: "Code Audit Services and Legacy Rescue",
      h1: "Code audit",
      h1Accent: "for a codebase nobody owns.",
      lead: "Three to five days of forensic reading, then a costed roadmap. You find out what is solid, what is rotting, and what each fix costs before you commit to anything.",
      description:
        "Code audit services for legacy and inherited codebases: security, dependency risk, Core Web Vitals, accessibility, and a keep/refactor/rewrite verdict per area. From $900.",
      serviceType: "Software audit",
      keywords: [
        "code audit services",
        "legacy code rescue",
        "technical due diligence",
        "codebase audit",
        "web app performance audit",
      ],
    },
    process: [
      {
        name: "Read it cold",
        detail:
          "Repo, deploy config and database. What the code cannot answer goes in the report as an open risk, never as a guess.",
      },
      {
        name: "Measure, don't opine",
        detail:
          "Bundle weight, Core Web Vitals, dependency and security risk, accessibility pass. Numbers you can re-run yourself.",
      },
      {
        name: "Call every area",
        detail:
          "Keep, refactor or rewrite, each with a cost and a reason, so you can argue with the reasoning instead of a vibe.",
      },
      {
        name: "Hand you the roadmap",
        detail:
          "Ordered, costed, risky items flagged, written for whoever executes it. Hiring me for the fixes is optional.",
      },
    ],
    faq: [
      {
        q: "Can you read a codebase cold, with nobody left to ask?",
        a: "That's the job. I work from the repo, the deploy config and the database; what the code can't answer goes in the report as a risk, not a guess.",
        d1: "REPO + INFRA + DATABASE",
        d2: "OPEN QUESTIONS LISTED AS RISKS",
      },
      {
        q: "Do you rewrite it, or just tell us it's bad?",
        a: "Neither alone. Every area gets a keep / refactor / rewrite call with a cost and a reason, so you can argue with the reasoning instead of a vibe.",
        d1: "PER-AREA VERDICT",
        d2: "COST AGAINST EACH FIX",
      },
      {
        q: "Can our own developers execute the roadmap?",
        a: "It's written for them: ordered, costed, risky items flagged. Hiring me for the fixes is an option, not the point of the document.",
        d1: "ORDERED + COSTED ROADMAP",
        d2: "NO LOCK-IN",
      },
      {
        q: "How fast do we know if it's salvageable?",
        a: "Three to five days for the full read. If it is structurally doomed you hear that on day two, not at the end of the week.",
        d1: "3-5 DAYS END TO END",
        d2: "EARLY WARNING ON DAY TWO",
      },
    ],
  },
];
