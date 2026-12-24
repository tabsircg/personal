import type { CaseStudy } from "./types";

const screen = (name: string, alt: string) => ({
  src: `/projects/ztalk/${name}.webp`,
  alt,
  width: 824,
  height: 1782,
});

export const ztalk: CaseStudy = {
  slug: "ztalk",
  name: "ZTalk",
  live: { label: "ztalk.zyncat.app", href: "https://ztalk.zyncat.app" },
  intro:
    "An Android app that turns your phone into a walkie-talkie. **No network, no SIM**, just phones talking to each other.",
  facts: [
    { label: "My part", value: "All of it" },
    { label: "Built with", value: "Java and HTML" },
    { label: "Used by", value: "My crew on site" },
    { label: "Runs on", value: "Android 12 or newer" },
    { label: "Size", value: "About 410 KB" },
  ],
  sections: [
    {
      title: "Why I made it",
      blocks: [
        {
          kind: "text",
          text: "I joined **a solar project as a technician**. Before commissioning, we checked cables together with the engineers. Often they had to test continuity between **two panels that are far apart**. The engineer stays at the main panel, and a technician walks to the other one.",
        },
        {
          kind: "text",
          text: "Talking was the problem. We had **no walkie-talkies**, the building had **zero network**, and other people were drilling around us. So **we shouted**.",
        },
        {
          kind: "text",
          text: "I figured our phones could do it. So I made an app that lets them **talk to each other directly**, and added what we needed there, like a **volume boost** and **noise reduction**.",
        },
        {
          kind: "clip",
          clip: {
            src: "/projects/ztalk/how-it-works.mp4",
            poster: "/projects/ztalk/how-it-works.webp",
            width: 1600,
            height: 900,
            label:
              "How ZTalk came about and what it does: two people testing a cable at two panels with no network, then their phones pairing with a code, talking inside one building, sharing a camera, and cutting the echo",
            hasSound: true,
          },
          caption: "The story and the app, in under a minute.",
        },
        {
          kind: "phones",
          pictures: [
            screen(
              "listen",
              "ZTalk while a crew member called Rahim is talking",
            ),
            screen(
              "talk",
              "ZTalk while you are talking, with the talk button lit",
            ),
            screen("invite", "ZTalk's invite screen with a QR code"),
          ],
          caption: "Hearing someone, talking, and adding a phone.",
        },
      ],
    },
    {
      title: "What it can't do",
      blocks: [
        {
          kind: "text",
          text: "It's **not a replacement for real walkie-talkies**. It only reaches as far as a hotspot or a nearby phone, at least for now. It's good for **quick talk in the same building** or in an open area.",
        },
      ],
    },
    {
      title: "How the phones connect",
      blocks: [
        {
          kind: "steps",
          steps: [
            { name: "Same Wi-Fi", note: "if there is any" },
            { name: "Hotspot", note: "one phone shares, the rest join" },
            { name: "Direct", note: "phone to phone, no router" },
          ],
        },
        {
          kind: "text",
          text: "You add a phone by **scanning a QR code**. After that, voice goes **straight from phone to phone**. It's encrypted, and there is no server in between.",
        },
        {
          kind: "points",
          points: [
            {
              lead: "Hold to talk.",
              text: "Hold the volume key and speak, so it works with gloves on.",
            },
            {
              lead: "Or stay on a call.",
              text: "There is a second mode where the mic stays on.",
            },
            {
              lead: "See who hears you.",
              text: "The screen shows how many people can hear you right now.",
            },
          ],
        },
      ],
    },
    {
      title: "The hard part",
      blocks: [
        {
          kind: "text",
          text: "**Echo.** With two phones on loudspeaker, each one picks up the other, and the sound **goes around and gets louder**. Android's own filter wasn't enough at high volume, so I **wrote my own**.",
        },
        {
          kind: "text",
          text: "**Dropped connections.** The phones lost each other **at random and didn't reconnect**. It was something low level inside the app. I fixed it, but honestly **I don't remember the details** anymore.",
        },
      ],
    },
    {
      title: "Now",
      blocks: [
        {
          kind: "text",
          text: "**My crew uses it on site**. I build it on my phone and my laptop.",
        },
      ],
    },
  ],
  seo: {
    title: "ZTalk Case Study - A Walkie-Talkie App for Places Without Network",
    description:
      "I was a technician on a solar project with no network and no walkie-talkies, so I built an Android app that turns phones into walkie-talkies.",
    published: "2026-12-24",
    image: "/og.jpg",
    category: "CommunicationApplication",
    system: "Android 12 or newer",
  },
};
