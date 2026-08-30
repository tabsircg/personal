import type { CaseStudy } from "./types";

const bulkScheduler = {
  src: "/projects/postchart/bulk-scheduler.webp",
  alt: "PostChart bulk uploader turning a Google Drive folder of videos into a schedule, with a scheduling rule open",
  cap: "The bulk screen — a Drive folder in, a rule on top, the resulting calendar before anything is committed.",
  w: 1600,
  h: 828,
};

const dashboard = {
  src: "/projects/postchart/dashboard.webp",
  alt: "PostChart dashboard showing reach, views, engagements and revenue across a fleet of managed Facebook pages",
  cap: "The page dashboard as it runs today.",
  w: 1600,
  h: 810,
};

export const postchart: CaseStudy = {
  slug: "postchart",
  wordmark: { a: "Post", b: "Chart" },
  srTitle: "- Facebook page management SaaS case study",
  dek: "A Facebook page-management system built end to end for one client's pod-page operation — five hundred pages, one engineer, ten months.",
  client: {
    name: "Eric Bihr",
    note: "Pod-page media operation — ~500 Facebook pages",
    monogram: "EB",
    photo: {
      src: "https://media.tabsircg.com/portfolio/testimonials/client_eric_profile.webp",
      alt: "Eric Bihr, founder of PostChart",
    },
  },
  facts: [
    { label: "Role", value: "Solo — design, build, ship" },
    { label: "Timeline", value: "Ten months — 2025-26" },
    { label: "Sector", value: "Social media SaaS" },
    { label: "Stack", value: "React · Node · MongoDB · Redis" },
  ],
  band: {
    title: "What it runs in production",
    stats: [
      { n: 27736, label: "Uploads pushed through the scheduler" },
      { n: 500, label: "Facebook pages under management" },
      { n: 10, unit: "K", label: "Posts scheduled a month" },
      { n: 100, unit: "+", label: "Operator accounts" },
    ],
  },
  chapters: [
    {
      id: "context",
      title: "Context",
      kicker: "Where it started",
      blocks: [
        {
          k: "prose",
          text: "Eric Bihr runs pod pages — Facebook pages that push hundreds of reaction-driven videos a month, with several operators working the same page on a rotation. When he found me the whole operation lived in a Google Drive folder, a spreadsheet of posting times, and a rotation only he could see. Every post was hand-placed: download the clip, open the page, write the caption, set the time, log it somewhere else.",
        },
        {
          k: "matrix",
          caption:
            "What the operation needed, against the tools already on the market",
          head: ["Requirement", "Buffer", "Meta Business Suite"],
          rows: [
            {
              need: "Bulk upload straight from a Drive folder",
              cells: ["No", "No"],
            },
            {
              need: "Evergreen recycling on an interval",
              cells: ["Partial", "No"],
            },
            {
              need: "Per-operator attribution on a shared page",
              cells: ["No", "No"],
            },
            {
              need: "Collision locks inside one page",
              cells: ["No", "No"],
            },
            {
              need: "Cost at five hundred pages",
              cells: ["Per page", "Free, manual"],
            },
          ],
        },
        {
          k: "prose",
          text: "Nothing he had tried covered it. The tools that came closest price per page, and at five hundred pages that arithmetic ends the conversation on its own. He hired me off Upwork to build the one that would, and the brief was blunt: five hundred pages, several operators, no spreadsheet.",
        },
      ],
    },
    {
      id: "approach",
      title: "Approach",
      kicker: "Two weeks before any code",
      blocks: [
        {
          k: "prose",
          text: "I spent the first two weeks not writing code. I watched the actual workflow — where a clip came from, who touched it, what got typed twice — and the problem was never missing information. It was missing sequence. Every tool in the stack was fine on its own; the operation lost its hours in the seams between them.",
        },
        {
          k: "flow",
          label: "The lifecycle one clip travels, end to end",
          steps: [
            { name: "Drive folder", note: "where editors drop clips" },
            { name: "Bulk import", note: "the whole folder, one screen" },
            { name: "Rules", note: "spacing, windows, recycling" },
            { name: "Queue", note: "one slot per page per minute" },
            { name: "Published", note: "Graph API, on the minute" },
            { name: "Recycled", note: "evergreen, back in the pool" },
          ],
        },
        {
          k: "prose",
          text: "So the product target became a single sentence: an operator should take a folder of fifty clips and have them scheduled, spaced and attributed without opening a second tab. Everything below follows from that one line.",
        },
      ],
    },
    {
      id: "system",
      title: "The system",
      kicker: "What shipped",
      blocks: [
        {
          k: "prose",
          text: "PostChart is built around the folder, not the post. The screen that matters takes a Drive folder and turns it into a schedule; a single-post composer exists, but it is the exception path rather than the main one. Three decisions carried most of the weight.",
        },
        {
          k: "decisions",
          rows: [
            {
              choice: "Bulk-first",
              against: "instead of a composer per post",
              why: "An operator arrives with fifty clips, not one. The primary screen takes the whole folder, applies a rule and shows the resulting calendar before anything is committed.",
            },
            {
              choice: "Rules, not timestamps",
              against: "instead of picking a time per post",
              why: "Nobody wants to choose four hundred times. Spacing, daily windows and a recycling interval are set once; the system derives every slot and shows you what it produced.",
            },
            {
              choice: "Roles on the page",
              against: "instead of one shared login",
              why: "Pod pages are worked by several operators. Permissions attach to the page, so a post carries the name of whoever queued it and attribution survives the rotation.",
            },
          ],
        },
        { k: "figure", fig: bulkScheduler },
      ],
    },
    {
      id: "scheduler",
      title: "The scheduler",
      kicker: "Redis, not a queue",
      blocks: [
        {
          k: "prose",
          text: "Underneath, the scheduler is one Redis sorted set per page. Scores are epoch milliseconds; a poller pops everything past its score once a second and hands it to the Graph API. MongoDB stays the source of truth — Redis only ever holds what is about to happen.",
        },
        {
          k: "flow",
          label: "One post, from committed slot to published",
          steps: [
            { name: "MongoDB", note: "source of truth" },
            { name: "Redis ZSET", note: "score = epoch ms" },
            { name: "Poller", note: "pops due, every second" },
            { name: "Graph API", note: "publishes to the page" },
            { name: "MongoDB", note: "result written back" },
          ],
        },
        {
          k: "prose",
          text: "I rejected BullMQ for this. Eric pays for RAM by the gigabyte, and a million scheduled posts fit in roughly fifty megabytes of sorted set — a fraction of what a general-purpose queue carries per job. The queue only has to answer one question, what is due, and a sorted set answers it in log time. The collision rule lives at the same layer: one page cannot take two posts inside the same minute boundary, so operators dump thousands of slots without checking each other's work.",
        },
      ],
    },
    {
      id: "wall",
      title: "The wall",
      kicker: "What Meta wouldn't allow",
      blocks: [
        {
          k: "prose",
          text: "The most expensive feature I built never shipped. Story uploads worked end to end in testing and died in production — the endpoint burns a quota scoped to the whole app rather than the page, so one operator's burst starves every other page on the platform. No plan tier raises it. The ceiling was Meta's, not ours.",
        },
        {
          k: "specs",
          rows: [
            { label: "Built", value: "Story uploads, end to end" },
            { label: "Blocked by", value: "App-level rate quota" },
            { label: "Shipped", value: "Never" },
          ],
        },
        {
          k: "prose",
          text: "So I ripped it out and told the client it was not coming back. A narrow browser-automation version surfaced months later and I turned it down — it would have worked for a handful of power users and broken the moment the fleet grew. Saying that plainly, with the reasoning, is part of the job.",
        },
      ],
    },
    {
      id: "billing",
      title: "Billing",
      kicker: "Making it a business",
      blocks: [
        {
          k: "prose",
          text: "Then the parts nobody demos. Stripe Checkout with webhooks and a subscription state that survives whatever Stripe decides to send. The Meta app review: screen recordings, use-case justifications, one rejection, a resubmission with a tighter narrative, approved. Small shops do not have that level of API access, and getting it is slow, unglamorous work.",
        },
        {
          k: "prose",
          text: "I also walked Eric through Google Cloud credentials, his own Facebook developer account and the live Stripe keys. The product is his, in his name, on his accounts — which is the part of delivering a SaaS nobody mentions until you have shipped one.",
        },
      ],
    },
    {
      id: "handoff",
      title: "The handoff",
      kicker: "Leaving well",
      blocks: [
        {
          k: "prose",
          text: "Ten months in, Eric brought on a junior developer to keep the monthly burn manageable. I reviewed his pull requests for a month and walked him through the scheduler and the non-obvious corners of the Facebook integration — the things that would have cost him weeks to find alone.",
        },
        {
          k: "quote",
          text: "If you have a chance to work with him, I would absolutely pick him over anybody else.",
          who: "Eric Bihr",
          role: "Founder — PostChart",
          portrait: {
            src: "https://media.tabsircg.com/portfolio/testimonials/client_eric_profile.webp",
            alt: "Eric Bihr, founder of PostChart",
          },
        },
        {
          k: "prose",
          text: "Two days after my last commit the scheduler broke. I took an hour-long call, screen-shared with the junior, narrowed it to his regression and we fixed it. I did not bill for the hour. Leaving well is worth more than the invoice.",
        },
      ],
    },
    {
      id: "today",
      title: "Today",
      kicker: "Still running",
      blocks: [
        {
          k: "prose",
          text: "PostChart is live at postchart.com and still ingesting — the newest upload in its bucket landed days before this page was written. The product has since grown YouTube support; that part is not my build. The Facebook core is: the scheduler, the recycling, the roles, the billing.",
        },
        {
          k: "specs",
          rows: [
            {
              label: "Delivered",
              value: "Full-stack app — React, Node, MongoDB, Redis",
            },
            {
              label: "Delivered",
              value: "Custom scheduler and collision engine",
            },
            {
              label: "Delivered",
              value: "Stripe billing, Meta review, handover",
            },
          ],
        },
        { k: "figure", fig: dashboard },
      ],
    },
  ],
  next: {
    kicker: "More work",
    name: "All projects",
    note: "The rest of the shelf, back on the home page",
    href: "/#projects",
  },
  cta: {
    kicker: "Your project",
    name: "Start yours",
    note: "SaaS and MVP builds — fixed price, scoped before we start",
    href: "/services/saas-mvp-development",
  },
  writeUp: {
    label: "Full write-up",
    href: "/blog/ten-months-on-postchart",
  },
  seo: {
    title: "PostChart Case Study - Custom Facebook Scheduler SaaS",
    description:
      "PostChart is a Facebook page management tool built solo for one client — bulk scheduling across 500 pages, 27,736 production uploads. The build, brief to handoff.",
    keywords: [
      "facebook scheduler",
      "facebook page management tool",
      "saas case study",
      "custom saas development",
      "bulk facebook post scheduler",
      "postchart",
    ],
    published: "2026-08-30",
    image: "/projects/postchart/og.jpg",
    imageAlt: "PostChart - 27,736 uploads pushed to production in ten months",
    app: {
      name: "PostChart",
      url: "https://postchart.com",
      category: "BusinessApplication",
      description:
        "Facebook page management tool for pod-page fleets — bulk scheduling from Google Drive, evergreen content recycling, per-operator attribution and roles.",
    },
  },
};
