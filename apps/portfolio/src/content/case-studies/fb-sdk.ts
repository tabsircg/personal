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
    "A typed Node client for the Facebook Graph API. You list the fields you want, and you get **exactly those back**.",
  facts: [
    { label: "My part", value: "All of it" },
    { label: "Built with", value: "TypeScript, Node, Redis" },
    { label: "Works with", value: "Graph API v25.0" },
    { label: "License", value: "MIT" },
  ],
  sections: [
    {
      title: "Why I made it",
      blocks: [
        {
          kind: "text",
          text: "It started as the **Facebook part of a scheduling tool**, and later I moved it into its own package.",
        },
        {
          kind: "text",
          text: "The Graph API **only returns the fields you ask for**. If you write one fixed type for a post, it's wrong most of the time. So here **the type comes from the request**. You didn't ask for createdTime, so using it is an error.",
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
      ],
    },
    {
      title: "How it works",
      blocks: [
        {
          kind: "points",
          points: [
            {
              lead: "Wrong fields don't compile.",
              text: "If you ask for a field that doesn't exist, TypeScript stops you before you run anything.",
            },
            {
              lead: "One kind of request.",
              text: "You can await a call on its own, or put the same call in a batch. Facebook allows 50 in one batch, so bigger ones get split for you.",
            },
            {
              lead: "Normal names.",
              text: "You write createdTime and Facebook sees created_time. The answer comes back as createdTime again.",
            },
          ],
        },
      ],
    },
    {
      title: "The comments problem",
      blocks: [
        {
          kind: "text",
          text: "Facebook has no quick way to read all new comments on a page. You have to **check every post**, and most of them have nothing new.",
        },
        {
          kind: "text",
          text: "But Facebook does **send a webhook** when a post gets a comment. So the SDK keeps a small list of posts that were active, in memory or in Redis, and **only reads those**.",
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
          text: "It's **on npm and the code is public**. It covers the parts I needed: pages, posts, comments, videos, reels, images, insights and webhooks. It **doesn't cover the whole Graph API**. Instagram has its own client in the same package.",
        },
      ],
    },
  ],
  seo: {
    title: "fb-sdk Case Study - Typed Facebook Graph API Client for Node",
    description:
      "How I built fb-sdk, a TypeScript client for the Facebook Graph API where the type of the answer comes from the fields you ask for.",
    published: "2026-12-24",
    image: "/og.jpg",
    category: "DeveloperApplication",
    system: "Node.js",
  },
};
