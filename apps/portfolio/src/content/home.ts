export type ProjectClip = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  hasSound?: boolean;
};

export type HomeProject = {
  slug: string;
  name: string;
  live: { label: string; href: string };
  source?: string;
  text: string;
  clip?: ProjectClip;
};

export type ProjectGroup = {
  name: string;
  projects: HomeProject[];
};

export const PROJECT_GROUPS: ProjectGroup[] = [
  {
    name: "Facebook tools",
    projects: [
      {
        slug: "postchart",
        name: "PostChart",
        live: { label: "postchart.com", href: "https://postchart.com" },
        text: "Schedules posts for **500 Facebook pages**, about **10,000 posts a month**. I **built it alone** for a client, and it took ten months.",
      },
      {
        slug: "fb-sdk",
        name: "fb-sdk",
        live: {
          label: "npmjs.com",
          href: "https://www.npmjs.com/package/@tabsircg/fb-sdk",
        },
        source: "https://github.com/tabsircg/meta-sdk",
        text: "A typed Node client for the **Facebook Graph API**. It's free on npm.",
        clip: {
          src: "/projects/fb-sdk/how-it-works.mp4",
          poster: "/projects/fb-sdk/how-it-works.webp",
          width: 1600,
          height: 900,
          label:
            "What fb-sdk does: a Facebook post's fields falling away until only the requested ones are left, 120 calls stacking into 3 requests, and only the 4 posts with a new comment being read",
          hasSound: true,
        },
      },
    ],
  },
  {
    name: "Zyncat",
    projects: [
      {
        slug: "zyncat",
        name: "Zyncat platform",
        live: { label: "zyncat.app", href: "https://zyncat.app" },
        text: "My own platform for **running social media**. You make the videos, plan the week, post, answer comments and see **what works**, all in **one place**.",
        clip: {
          src: "/zyncat.mp4",
          poster: "/zyncat.webp",
          width: 1280,
          height: 1138,
          label:
            "Zyncat filling a week of posts from the media library, writing captions and answering a comment",
        },
      },
      {
        slug: "zyncat-ui",
        name: "UI library",
        live: { label: "ui.zyncat.app", href: "https://ui.zyncat.app" },
        source: "https://github.com/zyncat/ui",
        text: "The **React components** I use in my own apps. There are **more than 40**, and they're free on npm.",
      },
    ],
  },
  {
    name: "Substations",
    projects: [
      {
        slug: "ztalk",
        name: "ZTalk",
        live: { label: "ztalk.zyncat.app", href: "https://ztalk.zyncat.app" },
        text: "A **push-to-talk Android app** for people working in a substation. Phones connect over Wi-Fi or directly to each other, so it **works without internet or a SIM**.",
        clip: {
          src: "/projects/ztalk/how-it-works.mp4",
          poster: "/projects/ztalk/how-it-works.webp",
          width: 1600,
          height: 900,
          label:
            "How ZTalk came about and what it does: two people testing a cable at two panels with no network, then their phones pairing with a code, talking inside one building, sharing a camera, and cutting the echo",
          hasSound: true,
        },
      },
    ],
  },
];

export const CLIENT = {
  quote:
    "If you have a chance to work with him, I would absolutely pick him over anybody else.",
  name: "Eric Bihr",
  role: "founder of PostChart",
  video: "/eric-bihr.mp4",
  poster: "/eric-bihr.webp",
  captions: "/eric-bihr.vtt",
};
