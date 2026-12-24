export type ProjectClip = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
};

export type HomeProject = {
  name: string;
  href: string;
  text: string;
  clip?: ProjectClip;
  more?: { label: string; href: string; project: string };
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
        name: "PostChart",
        href: "https://postchart.com",
        text: "Schedules posts for 500 Facebook pages, about 10,000 posts a month. I built it alone for a client, and it took ten months.",
        more: {
          label: "How I built it",
          href: "/projects/postchart",
          project: "postchart",
        },
      },
      {
        name: "fb-sdk",
        href: "https://www.npmjs.com/package/@tabsircg/fb-sdk",
        text: "A typed Node client for the Facebook Graph API. It's free on npm.",
      },
    ],
  },
  {
    name: "Zyncat",
    projects: [
      {
        name: "Scheduler",
        href: "https://zyncat.app",
        text: "My own product, for scheduling social media posts. You plan the week and it does the posting. It can also cut a long video into shorts.",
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
        name: "UI library",
        href: "https://www.npmjs.com/package/@zyncat/ui",
        text: "The React components I use in my own apps. There are more than 40, and they're free on npm.",
      },
    ],
  },
  {
    name: "Substations",
    projects: [
      {
        name: "Phase",
        href: "/engineering/phase",
        text: "A push-to-talk Android app for people working in a substation. Phones connect over Wi-Fi or directly to each other, so it works without internet or a SIM.",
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
