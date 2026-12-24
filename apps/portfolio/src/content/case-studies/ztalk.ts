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
    "A push-to-talk Android app for people working in a substation. It works **without internet or a SIM**.",
  facts: [
    { label: "My part", value: "All of it" },
    { label: "Built with", value: "Java and HTML" },
    { label: "Runs on", value: "Android 12 or newer" },
    { label: "Size", value: "About 410 KB" },
  ],
  sections: [
    {
      title: "What it's for",
      blocks: [
        {
          kind: "text",
          text: "On a site, two people often need to talk while they stand at different panels. There may be **no signal**, and both of them have **gloves on**. ZTalk turns their phones into walkie-talkies. You **hold the volume key and talk**.",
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
          text: "It measures the links it has and **uses the fastest one**. You add a phone by **scanning a QR code**. After that, voice goes **straight from phone to phone**. It's encrypted, and there is **no server in between**.",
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
              lead: "Two modes.",
              text: "Walkie-talkie, where you hold to talk, and Call, where the mic stays on.",
            },
            {
              lead: "Always show who hears you.",
              text: "The screen says how many people can hear you right now, so you don't talk to nobody.",
            },
            {
              lead: "Keep Android out of the engine.",
              text: "The network, encryption and audio code is plain Java. I can test it on its own, with a fake second phone that answers back.",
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
          text: "Echo. When two phones are on loudspeaker, each one picks up the other, and the sound **goes around and gets louder**. Android's own echo filter wasn't enough at high volume, **so I'm writing one**. In my simulations it brings the echo down by **about 30 dB**. I still have to try it on more real phones.",
        },
      ],
    },
    {
      title: "Built on a phone",
      blocks: [
        {
          kind: "text",
          text: "I built the whole app **in Termux, on an Android phone**. No Android Studio.",
        },
      ],
    },
  ],
  seo: {
    title: "ZTalk Case Study - Push-to-Talk App for Substation Crews",
    description:
      "How I built ZTalk, an Android walkie-talkie app that works over Wi-Fi, a hotspot or a direct phone link, without internet.",
    published: "2026-12-24",
    image: "/og.jpg",
    category: "CommunicationApplication",
    system: "Android 12 or newer",
  },
};
