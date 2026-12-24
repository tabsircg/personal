import type { CaseStudy } from "./types";

export const postchart: CaseStudy = {
  slug: "postchart",
  name: "PostChart",
  live: { label: "postchart.com", href: "https://postchart.com" },
  intro:
    "A tool that schedules posts for **500 Facebook pages**. I **built it alone** for one client, Eric Bihr.",
  facts: [
    { label: "My part", value: "All of it" },
    { label: "Time", value: "Ten months, 2025 to 2026" },
    { label: "Built with", value: "React, Node, MongoDB, Redis" },
    { label: "Posts", value: "About 10,000 a month" },
    { label: "Uploads", value: "27,736 by August 2026" },
  ],
  sections: [
    {
      title: "The problem",
      blocks: [
        {
          kind: "text",
          text: "Eric runs Facebook pages that post **hundreds of videos a month**, and several people work on the same page. When he found me on Upwork, all of it lived in **a Google Drive folder and a spreadsheet** of posting times.",
        },
        {
          kind: "text",
          text: "Every post was **done by hand**. Download the clip, open the page, write the caption, set the time, then write it down somewhere else. The tools he tried didn't cover what he needed.",
        },
        {
          kind: "table",
          head: ["He needed", "Buffer", "Meta"],
          rows: [
            ["Upload from a Drive folder", "No", "No"],
            ["Post old videos again", "Partly", "No"],
            ["See who posted what", "No", "No"],
            ["Two posts never clash", "No", "No"],
            ["Price for 500 pages", "Per page", "Free"],
          ],
        },
      ],
    },
    {
      title: "Before the code",
      blocks: [
        {
          kind: "text",
          text: "I didn't write any code **for the first two weeks**. I watched how they worked: where a clip came from, who touched it, and what got typed twice. After that the goal was simple. Someone should be able to take **a folder of 50 clips** and schedule all of them without opening a second tab.",
        },
        {
          kind: "steps",
          steps: [
            { name: "Drive folder", note: "editors drop their clips here" },
            { name: "Import", note: "the whole folder at once" },
            { name: "Rules", note: "gaps, posting hours, repeats" },
            { name: "Queue", note: "one post per page per minute" },
            { name: "Facebook", note: "posted on time" },
          ],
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
              lead: "Folders first.",
              text: "People come with 50 clips, not one. So the main screen takes a whole folder and shows the full calendar before anything is saved.",
            },
            {
              lead: "Rules, not times.",
              text: "Nobody wants to pick 400 times by hand. You set the gap and the hours once, and it works out every slot.",
            },
            {
              lead: "Everyone has a login.",
              text: "Permissions are set per page, so you can always see who queued a post.",
            },
          ],
        },
        {
          kind: "picture",
          picture: {
            src: "/projects/postchart/bulk-scheduler.webp",
            alt: "PostChart's bulk screen turning a Google Drive folder of videos into a schedule",
            width: 1600,
            height: 828,
          },
          caption:
            "The bulk screen. A Drive folder goes in, a schedule comes out.",
        },
      ],
    },
    {
      title: "The scheduler",
      blocks: [
        {
          kind: "text",
          text: "Each page has **a sorted set in Redis**, and the score is the time a post is due. **Once a second** a small worker takes everything that is due and sends it to Facebook. The real data **stays in MongoDB**. Redis only holds what is coming up.",
        },
        {
          kind: "text",
          text: "I didn't use a job queue like BullMQ, because Eric pays for memory. This way **a million scheduled posts fit in about 50 MB**. It also made one rule easy: a page **can't get two posts in the same minute**.",
        },
      ],
    },
    {
      title: "What didn't work",
      blocks: [
        {
          kind: "text",
          text: "I built story uploads, and they **worked in testing**. **In production they failed**. Facebook counts that limit **for the whole app**, not for each page, so one busy person could block everyone else. No plan raises it. I **took the feature out** and told Eric why.",
        },
      ],
    },
    {
      title: "Handing it over",
      blocks: [
        {
          kind: "text",
          text: "PostChart is **in Eric's name**, on his own Stripe, Google Cloud and Facebook accounts. I also got it through Meta's app review. They said **no the first time and yes the second**.",
        },
        {
          kind: "text",
          text: "After ten months he hired a junior developer, and I **reviewed his code for a month**. Two days after my last commit the scheduler broke. We got on a call, found the bug and fixed it in an hour. I **didn't bill for that**.",
        },
        {
          kind: "quote",
          text: "If you have a chance to work with him, I would absolutely pick him over anybody else.",
          by: "Eric Bihr, founder of PostChart",
        },
      ],
    },
    {
      title: "Now",
      blocks: [
        {
          kind: "text",
          text: "PostChart is **still running**. It has YouTube support now, which I didn't build. The Facebook side is mine: **the scheduler, the repeats, the roles and the billing**.",
        },
        {
          kind: "picture",
          picture: {
            src: "/projects/postchart/dashboard.webp",
            alt: "PostChart's dashboard with reach, views, engagement and revenue for its Facebook pages",
            width: 1600,
            height: 810,
          },
          caption: "The dashboard.",
        },
      ],
    },
  ],
  more: {
    label: "I wrote more about it on my blog",
    href: "/blog/ten-months-on-postchart",
  },
  seo: {
    title: "PostChart Case Study - Custom Facebook Scheduler SaaS",
    description:
      "PostChart is a Facebook page management tool I built alone for one client. Bulk scheduling across 500 pages, 27,736 uploads. How it was built, from brief to handoff.",
    published: "2026-08-30",
    image: "/projects/postchart/og.jpg",
    category: "BusinessApplication",
    system: "Web",
  },
};
