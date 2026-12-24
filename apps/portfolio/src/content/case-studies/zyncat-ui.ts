import type { CaseStudy } from "./types";

export const zyncatUi: CaseStudy = {
  slug: "zyncat-ui",
  name: "Zyncat UI",
  live: { label: "ui.zyncat.app", href: "https://ui.zyncat.app" },
  source: "https://github.com/zyncat/ui",
  intro:
    "The React components I use in my own apps. **More than 40** of them, with no other packages needed.",
  facts: [
    { label: "My part", value: "All of it" },
    { label: "Built with", value: "React 19, TypeScript, CSS" },
    { label: "Depends on", value: "Only React" },
    { label: "License", value: "MIT" },
  ],
  sections: [
    {
      title: "Why I made it",
      blocks: [
        {
          kind: "text",
          text: "I made it **for my own apps first**. Every component is there because **one of my products needed it**, and the props are the ones that made that product simpler.",
        },
      ],
    },
    {
      title: "What I decided",
      blocks: [
        {
          kind: "points",
          points: [
            {
              lead: "Plain CSS.",
              text: "No Tailwind and no CSS in JavaScript. If you use Tailwind yourself, one import makes the colors and sizes work there too.",
            },
            {
              lead: "Eight settings.",
              text: "You change the main color or the corner radius in one file, and everything else follows. Dark mode is included.",
            },
            {
              lead: "One import, one component.",
              text: "You can't import the whole library by accident. A dialog loads the dialog's CSS and nothing else.",
            },
          ],
        },
        {
          kind: "code",
          sample: {
            file: "zyncat.theme.css",
            lines: [
              ":root {",
              "  --accent: oklch(0.58 0.19 292);",
              "  --radius: 0.75rem;",
              "}",
            ],
          },
        },
      ],
    },
    {
      title: "The motion",
      blocks: [
        {
          kind: "text",
          text: "I wrote a **small animation engine** on top of the browser's own animation API, so there is no animation package to install. You can **interrupt any animation halfway** and it carries on from where it is. If someone has reduced motion turned on, all of it calms down in one place.",
        },
      ],
    },
    {
      title: "Made for coding agents too",
      blocks: [
        {
          kind: "text",
          text: "It comes with **an MCP server**. When an AI agent writes code with these components, it can **look up the real props** and doesn't have to guess.",
        },
      ],
    },
    {
      title: "Now",
      blocks: [
        {
          kind: "text",
          text: "It's **free on npm** and the code is public. Zyncat runs on it. I don't run it as a community project, so if you use it, **pin a version**.",
        },
      ],
    },
  ],
  seo: {
    title:
      "Zyncat UI Case Study - A React Component Library With No Dependencies",
    description:
      "How I built Zyncat UI, more than 40 React 19 components in plain CSS with their own small animation engine.",
    published: "2026-12-24",
    image: "/og.jpg",
    category: "DeveloperApplication",
    system: "Web",
  },
};
