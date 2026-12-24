import type { CaseStudy } from "./types";

export const fbSdk: CaseStudy = {
  slug: "fb-sdk",
  name: "fb-sdk",
  live: {
    label: "npmjs.com",
    href: "https://www.npmjs.com/package/@tabsircg/fb-sdk",
  },
  source: "https://github.com/tabsircg/meta-sdk",
  intro:
    "A typed Node client for the Facebook and Instagram APIs. You list the fields you want, and you get **exactly those back**.",
  facts: [
    { label: "My part", value: "All of it" },
    { label: "Built with", value: "TypeScript, Node, Redis" },
    { label: "Used in", value: "Zyncat" },
    { label: "Works with", value: "Graph API v25.0" },
    { label: "License", value: "MIT" },
  ],
  sections: [
    {
      title: "Why I made it",
      blocks: [
        {
          kind: "text",
          text: "Facebook's API is **the worst one I've worked with**. The docs are often **out of date**, the limits and errors feel **random**, and it's hard to tell which API you need. I also couldn't find a **properly typed SDK** for it.",
        },
        {
          kind: "text",
          text: "Agents write a lot of the code now. Even then, **you need types** if the project is going to grow. So I built one **while working on Zyncat**, for Facebook and Instagram.",
        },
      ],
    },
    {
      title: "How it works",
      blocks: [
        {
          kind: "clip",
          clip: {
            src: "/projects/fb-sdk/how-it-works.mp4",
            poster: "/projects/fb-sdk/how-it-works.webp",
            width: 1600,
            height: 900,
            label:
              "What fb-sdk does: a Facebook post's fields falling away until only the requested ones are left, 120 calls stacking into 3 requests, and only the 4 posts with a new comment being read",
            hasSound: true,
          },
          caption: "What it does, in 38 seconds.",
        },
        {
          kind: "text",
          text: "The Graph API **only returns the fields you ask for**. So here **the type comes from your request**. If you didn't ask for createdTime, using it is an error.",
        },
        {
          kind: "code",
          sample: {
            file: "read-a-post.ts",
            wrong: "post.createdTime",
            lines: [
              "const post = await sdk.post(id).get({",
              "  id: true,",
              "  message: true,",
              "});",
              "",
              "post.message     // string",
              "post.createdTime // error",
            ],
          },
        },
        {
          kind: "points",
          points: [
            {
              lead: "Wrong fields don't compile.",
              text: "If a field doesn't exist, TypeScript stops you before you run anything.",
            },
            {
              lead: "Normal names.",
              text: "You write createdTime and Facebook sees created_time. It's converted both ways, in the types too.",
            },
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
              lead: "The types.",
              text: "I spent days on them until the structure was clear.",
            },
            {
              lead: "Batching.",
              text: "Facebook allows 50 calls in one batch. You can await a call on its own or put the same call in a batch, and bigger batches get split for you.",
            },
            {
              lead: "Comments.",
              text: "Facebook has no way to get all the comments of a page. You have to check every post, and most of them have nothing new.",
            },
          ],
        },
      ],
    },
    {
      title: "How I solved the comments",
      blocks: [
        {
          kind: "text",
          text: "Facebook does **send a webhook** when a post gets a comment. You give the SDK **a store**, in memory or in Redis, and it remembers which posts were active. Then it **only reads those**. Getting the webhooks right was hard too.",
        },
        {
          kind: "steps",
          steps: [
            { name: "Webhook", note: "a post got a comment" },
            { name: "Store", note: "remembers which post, and when" },
            { name: "Read", note: "only the posts on that list" },
          ],
        },
      ],
    },
    {
      title: "Now",
      blocks: [
        {
          kind: "text",
          text: "It's **on npm and the code is public**. It doesn't cover the whole Graph API, only the parts I needed: pages, posts, comments, videos, reels, images, insights and webhooks.",
        },
      ],
    },
  ],
  seo: {
    title: "fb-sdk Case Study - Typed Facebook Graph API Client for Node",
    description:
      "Why I wrote my own typed SDK for the Facebook and Instagram APIs, and how it handles types, batching and comments.",
    published: "2026-12-24",
    image: "/og.jpg",
    category: "DeveloperApplication",
    system: "Node.js",
  },
};
