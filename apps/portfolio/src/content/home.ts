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

export const HOME_PROJECTS: HomeProject[] = [
  {
    name: "PostChart",
    href: "https://postchart.com",
    text: "A Facebook scheduler I built alone in ten months for one client. It runs 500 pages and 10,000 posts a month.",
    more: {
      label: "How I built it",
      href: "/projects/postchart",
      project: "postchart",
    },
  },
  {
    name: "Zyncat",
    href: "https://zyncat.app",
    text: "My own product. A social media scheduler that also cuts long videos into shorts.",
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
    name: "Phase",
    href: "/engineering/phase",
    text: "A push-to-talk Android app for substation crews. It works phone to phone with no internet.",
  },
  {
    name: "Zyncat UI",
    href: "https://www.npmjs.com/package/@zyncat/ui",
    text: "The React component library behind my own apps. More than 40 components, free on npm.",
  },
  {
    name: "fb-sdk",
    href: "https://www.npmjs.com/package/@tabsircg/fb-sdk",
    text: "A typed Facebook Graph API client for Node, free on npm.",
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
