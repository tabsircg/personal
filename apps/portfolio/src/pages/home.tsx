import { ClosingEmail } from "@/components/home/closing-email";
import { DrawOnView } from "@/components/home/draw-on-view";
import { IntroTitle } from "@/components/home/intro-title";
import { LiveLink } from "@/components/home/live-link";
import { Marked } from "@/components/home/marked";
import { PenMark } from "@/components/home/pen-mark";
import { ProjectActions } from "@/components/home/project-actions";
import { ProjectClip } from "@/components/home/project-clip";
import { JsonLd, type Page } from "@/document";
import { homeGraph } from "@/lib/structured-data";
import { Notebook } from "@/components/home/notebook";
import { TurnLink } from "@/components/home/turn-link";
import { Outbound } from "@/components/home/outbound";
import { CLIENT, PROJECT_GROUPS } from "@/content/home";
import { CONTACT_EMAIL, LEGAL_ENTITY_NAME, SOCIAL_URLS } from "@/lib/identity";

const TITLE = "Tabsir, full-stack developer";
const DESCRIPTION =
  "Full-stack developer from Bangladesh. I build web apps with TypeScript, React, Next.js and Node. Here is my work and how to reach me.";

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

function Home() {
  return (
    <Notebook path="/">
      <JsonLd graph={homeGraph} />

      <header className="home__intro">
        <IntroTitle underline={<PenMark id="title-line" shape="underline" />} />
        <p>
          I've been building web apps for <strong>two years</strong>, mostly
          with <strong>TypeScript, React, Next.js and Node</strong>. I usually{" "}
          <strong>work alone</strong>, so I do the frontend, the backend and the
          server. I'm from Bangladesh.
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
          tabIndex={-1}
          data-cgd-scroll="work_seen"
          data-cgd-scroll-threshold="0.5"
        >
          Work
        </h2>
        {PROJECT_GROUPS.map((group, index) => (
          <div className="home__group">
            <h3>{group.name}</h3>
            <DrawOnView className="home__brace">
              <PenMark id={`brace-${index}`} shape="brace" />
            </DrawOnView>
            <ul>
              {group.projects.map((project) => (
                <li>
                  <h4>
                    <LiveLink
                      id={project.slug}
                      live={project.live}
                      name={project.name}
                    />
                  </h4>
                  <p>
                    <Marked text={project.text} />
                  </p>
                  <ProjectActions
                    slug={project.slug}
                    name={project.name}
                    source={project.source}
                  />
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
          tabIndex={-1}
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
              playsinline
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
                srclang="en"
                label="English"
              />
            </video>
          </div>
        </figure>
      </section>

      <footer className="home__close">
        <h2 id="contact" tabIndex={-1}>
          If you need a developer, email me.
        </h2>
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
              <li>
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
              <li>
                {link.href === "/blog" ? (
                  <TurnLink href={link.href}>{link.label}</TurnLink>
                ) : (
                  <a href={link.href}>{link.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>
        <p className="home__small home__company">{LEGAL_ENTITY_NAME}</p>
      </footer>
    </Notebook>
  );
}

export const homePage: Page = {
  path: "/",
  bundle: "notebook",
  title: TITLE,
  description: DESCRIPTION,
  body: <Home />,
};
