import type { Metadata } from "next";
import { Nunito, Nunito_Sans } from "next/font/google";
import Link from "next/link";
import { ProjectClip } from "@/components/home/project-clip";
import { StructuredData } from "@/components/sections/structured-data";
import { Outbound } from "@/components/ui/outbound";
import { CLIENT, HOME_PROJECTS } from "@/content/home";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  LEGAL_ADDRESS_LINE,
  LEGAL_ENTITY_NAME,
  PERSON_NAME,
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
  "I build web products on my own, from an empty repo to live. See the work, hear from a client, get in touch.";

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

      <header className="home__intro">
        <img
          className="home__photo"
          src="/headshot.webp"
          alt={PERSON_NAME}
          width={72}
          height={72}
        />
        <h1>
          {"I'm Tabsir, "}
          <span className="home__together">a full-stack developer.</span>
        </h1>
        <p>
          I build web products on my own, from an empty repo to live, and I fix
          them when they break. Two years in production, mostly TypeScript,
          React, Next.js and Node. Based in Bangladesh.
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
        <ul className="home__work">
          {HOME_PROJECTS.map((project) => (
            <li key={project.name}>
              <h3>
                <Outbound href={project.href}>{project.name}</Outbound>
              </h3>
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
      </section>

      <section aria-labelledby="client">
        <h2
          id="client"
          data-cgd-scroll="proof_seen"
          data-cgd-scroll-threshold="0.5"
        >
          From a client
        </h2>
        <figure className="home__client">
          <blockquote>{`"${CLIENT.quote}"`}</blockquote>
          <figcaption>
            {CLIENT.name}, {CLIENT.role}
          </figcaption>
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
        </figure>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">Contact</h2>
        <p>
          Email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-cgd-goal="contact_email"
            data-cgd-goal-source="footer"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          and I will reply within 12 hours.
        </p>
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
      </section>

      <footer className="home__foot">
        <ul className="home__links">
          {PAGES.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <address>
          {LEGAL_ENTITY_NAME}, {LEGAL_ADDRESS_LINE}
        </address>
      </footer>
    </div>
  );
}
