import type { CaseStudy } from "./types";

export const zyncat: CaseStudy = {
  slug: "zyncat",
  name: "Zyncat",
  live: { label: "zyncat.app", href: "https://zyncat.app" },
  intro:
    "My own social media scheduler. You **plan the week once** and it posts to Facebook, Instagram and TikTok.",
  facts: [
    { label: "My part", value: "All of it" },
    { label: "Built with", value: "Next.js, React, TypeScript" },
    { label: "For", value: "Creators and agencies" },
  ],
  sections: [
    {
      title: "Why I made it",
      blocks: [
        {
          kind: "text",
          text: "PostChart was made for **one client and only for Facebook**. **Zyncat is mine**, and it's for anyone who posts to a few accounts every week.",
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
        {
          kind: "points",
          points: [
            {
              lead: "Fill the week at once.",
              text: "Each channel has its own posting times. You pick videos from the library, and they go into the next free slots.",
            },
            {
              lead: "Check before saving.",
              text: "Every network has its own limits for length, size and captions. Zyncat checks them when you save, not when the post is due.",
            },
            {
              lead: "Nobody approves their own post.",
              text: "In a team, someone else has to say yes. You can also ask for changes and leave a note.",
            },
            {
              lead: "One inbox.",
              text: "Comments from Facebook and Instagram come to the same place, and you answer them there.",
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
          text: "There are **four parts**: the web app, the backend, a publisher that sends the posts, and a video studio. The web app's API code is **generated from the backend**. When I change something in the backend, TypeScript **shows me what broke** in the app.",
        },
        {
          kind: "text",
          text: "The buttons, tables, calendars and menus come from Zyncat UI, **my own component library**.",
        },
      ],
    },
    {
      title: "Seeing what works",
      blocks: [
        {
          kind: "text",
          text: "The analytics page starts with **a few plain sentences**, then the charts. It shows which kind of post **does better than your usual one**, and what time of day works.",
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
          text: "**Zyncat is live** and I'm still working on it. There's a **free trial** if you want to look around.",
        },
      ],
    },
  ],
  seo: {
    title: "Zyncat Case Study - Building My Own Social Media Scheduler",
    description:
      "How I built Zyncat, a social media scheduler with a calendar, approvals, a comment inbox and analytics.",
    published: "2026-12-24",
    image: "/og.jpg",
    category: "BusinessApplication",
    system: "Web",
  },
};
