import type { Metadata } from "next";
import { Nunito, Nunito_Sans } from "next/font/google";
import Link from "next/link";
import { Binding } from "@/components/home/binding";
import { ClosingEmail } from "@/components/home/closing-email";
import { DrawOnView } from "@/components/home/draw-on-view";
import { IntroTitle } from "@/components/home/intro-title";
import { PenMark } from "@/components/home/pen-mark";
import { ProjectClip } from "@/components/home/project-clip";
import { StructuredData } from "@/components/sections/structured-data";
import { Outbound } from "@/components/ui/outbound";
import { CLIENT, PROJECT_GROUPS } from "@/content/home";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  LEGAL_ENTITY_NAME,
  SOCIAL_URLS,
} from "@/lib/identity";
import "./home.css";

const titleFont = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--title-font",
});

const bodyFont = Nunito_Sans({ subsets: ["latin"], display: "swap" });

const TITLE = "Tabsir, full-stack developer";
const DESCRIPTION =
  "Full-stack developer from Bangladesh. I build web apps with TypeScript, React, Next.js and Node. Here is my work and how to reach me.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/",
    siteName: BRAND_NAME,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
};

const ELSEWHERE = [
  { label: "WhatsApp", href: SOCIAL_URLS.whatsapp, goal: "contact_whatsapp" },
  { label: "LinkedIn", href: SOCIAL_URLS.linkedin },
  { label: "GitHub", href: SOCIAL_URLS.github },
  { label: "Upwork", href: SOCIAL_URLS.upwork },
];

const PAGES = [
  { label: "Writing", href: "/blog" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refunds", href: "/refund-policy" },
];

export default function Home() {
  return (
    <div className={`home ${bodyFont.className} ${titleFont.variable}`}>
      <StructuredData />
      <Binding />

      <header className="home__intro">
        <IntroTitle underline={<PenMark id="title-line" shape="underline" />} />
        <p>
          I've been building web apps for two years, mostly with TypeScript,
          React, Next.js and Node. I usually work alone, so I do the frontend,
          the backend and the server. I'm from Bangladesh.
        </p>
        <p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-cgd-goal="contact_email"
            data-cgd-goal-source="hero"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </header>

      <section aria-labelledby="work">
        <h2
          id="work"
          data-cgd-scroll="work_seen"
          data-cgd-scroll-threshold="0.5"
        >
          Work
        </h2>
        {PROJECT_GROUPS.map((group, index) => (
          <div className="home__group" key={group.name}>
            <h3>{group.name}</h3>
            <DrawOnView className="home__brace">
              <PenMark id={`brace-${index}`} shape="brace" />
            </DrawOnView>
            <ul>
              {group.projects.map((project) => (
                <li key={project.name}>
                  <h4>
                    <Outbound href={project.href}>{project.name}</Outbound>
                  </h4>
                  <p>
                    {project.text}
                    {project.more ? (
                      <>
                        {" "}
                        <Link
                          href={project.more.href}
                          data-cgd-goal="case_study_opened"
                          data-cgd-goal-project={project.more.project}
                        >
                          {project.more.label}
                        </Link>
                      </>
                    ) : null}
                  </p>
                  {project.clip ? <ProjectClip clip={project.clip} /> : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="client">
        <h2
          id="client"
          data-cgd-scroll="proof_seen"
          data-cgd-scroll-threshold="0.5"
        >
          What a client said
        </h2>
        <figure className="home__client">
          <DrawOnView className="home__quote">
            <PenMark id="quote-bar" shape="bar" />
            <blockquote>{`"${CLIENT.quote}"`}</blockquote>
          </DrawOnView>
          <figcaption>
            {CLIENT.name}, {CLIENT.role}
          </figcaption>
          <div className="home__reel">
            <video
              controls
              playsInline
              preload="none"
              poster={CLIENT.poster}
              width={960}
              height={540}
              aria-label={`${CLIENT.name} on working with Tabsir`}
            >
              <source src={CLIENT.video} type="video/mp4" />
              <track
                default
                kind="captions"
                src={CLIENT.captions}
                srcLang="en"
                label="English"
              />
            </video>
          </div>
        </figure>
      </section>

      <footer className="home__close">
        <h2 id="contact">If you need a developer, email me.</h2>
        <ClosingEmail loop={<PenMark id="email-loop" shape="loop" />} />
        <p>
          I reply within 12 hours.{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-cgd-goal="contact_email"
            data-cgd-goal-source="footer"
          >
            Open mail app
          </a>
        </p>
        <div className="home__lists">
          <ul className="home__links">
            {ELSEWHERE.map((link) => (
              <li key={link.label}>
                <Outbound
                  href={link.href}
                  {...(link.goal
                    ? {
                        "data-cgd-goal": link.goal,
                        "data-cgd-goal-source": "footer",
                      }
                    : {})}
                >
                  {link.label}
                </Outbound>
              </li>
            ))}
          </ul>
          <ul className="home__links home__small">
            {PAGES.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="home__small home__company">{LEGAL_ENTITY_NAME}</p>
      </footer>
    </div>
  );
}
