import type { CaseStudy } from "./types";

export const zyncat: CaseStudy = {
  slug: "zyncat",
  name: "Zyncat",
  live: { label: "zyncat.app", href: "https://zyncat.app" },
  intro:
    "My own app for social media. **Plan the week once**, and it posts to Facebook, Instagram and TikTok.",
  facts: [
    { label: "My part", value: "All of it, with AI tools" },
    { label: "Built with", value: "Next.js, React, TypeScript" },
    { label: "Users", value: "Only me for now" },
  ],
  sections: [
    {
      title: "Why I made it",
      blocks: [
        {
          kind: "text",
          text: "PostChart was **a client project**. It was built around **one way of working**, and it had to be ready quickly. The design and the features were **not my decisions** to make, and that's normal for client work.",
        },
        { kind: "text", text: "But working on it showed me two things." },
        {
          kind: "points",
          points: [
            {
              lead: "There is real money in this.",
              text: "I saw pages earn thousands of dollars a month with very simple videos. The people behind them knew something I didn't.",
            },
            {
              lead: "No app does all of it.",
              text: "Making content, finding what goes viral, editing and scheduling were separate apps. Most of them cost far more than they should, and with AI that makes even less sense.",
            },
          ],
        },
        {
          kind: "text",
          text: "So I wanted **one polished app that does all of it**, cheap enough that nobody wants the trouble of building it themselves. I also **wanted the studio for myself**.",
        },
        {
          kind: "clip",
          clip: {
            src: "/zyncat.mp4",
            poster: "/zyncat.webp",
            width: 1280,
            height: 1138,
            label:
              "Zyncat filling a week of posts from the media library, writing captions and answering a comment",
          },
          caption: "Filling a week from the media library.",
        },
      ],
    },
    {
      title: "How a post goes out",
      blocks: [
        {
          kind: "steps",
          steps: [
            { name: "Library", note: "upload, or import from Drive" },
            { name: "Calendar", note: "posts go into free time slots" },
            { name: "Captions", note: "one for all, or one per network" },
            { name: "Approval", note: "someone else can check it first" },
            { name: "Posted", note: "with two retries if it fails" },
          ],
        },
      ],
    },
    {
      title: "The hard parts",
      blocks: [
        {
          kind: "points",
          points: [
            {
              lead: "The architecture.",
              text: "I started from where PostChart ended, but I had to redo the whole UI and the whole backend. Settling on the backend was hard.",
            },
            {
              lead: "Finding what goes viral.",
              text: "Showing popular videos is easy. Making it good enough to be useful was not.",
            },
            {
              lead: "The content studio.",
              text: "AI can already make endless low quality content. The hard part is tools that help you make something people really want to watch.",
            },
          ],
        },
      ],
    },
    {
      title: "How it's built",
      blocks: [
        {
          kind: "text",
          text: "There are **four parts**: the web app, the backend, a publisher that sends the posts, and a video studio. The web app's API code is **generated from the backend**. When I change the backend, TypeScript **shows me what broke** in the app.",
        },
        {
          kind: "text",
          text: "The buttons, tables and menus come from Zyncat UI, **my own component library**.",
        },
        {
          kind: "clip",
          clip: {
            src: "/projects/zyncat/analytics.mp4",
            poster: "/projects/zyncat/analytics.webp",
            width: 1280,
            height: 1138,
            label:
              "Zyncat's analytics page scrolling from a short summary to charts of what works and when posts do best",
          },
          caption: "The analytics page, with sample data.",
        },
      ],
    },
    {
      title: "Now",
      blocks: [
        {
          kind: "text",
          text: "It's **still early**. Right now **I'm the only one using it**. The app is open at zyncat.app, and there's a free trial if you want to look around.",
        },
      ],
    },
  ],
  seo: {
    title: "Zyncat Case Study - Building My Own Social Media Scheduler",
    description:
      "Why I started my own social media app after a client project, what was hard, and where it is now.",
    published: "2026-12-24",
    image: "/og.jpg",
    category: "BusinessApplication",
    system: "Web",
  },
};
