import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PHASE_APK,
  PHASE_FEATURES,
  PHASE_PATH,
  PHASE_RELEASE,
  PHASE_REQUIRES,
  PHASE_SCREENS,
  PHASE_STEPS,
} from "@/content/phase";
import { BRAND_NAME, PERSON_ID, SITE_URL, WEBSITE_ID } from "@/lib/identity";
import "./phase.css";

const TITLE = `Phase: Push-to-Talk for Substation Crews - ${BRAND_NAME}`;
const DESCRIPTION =
  "Phase is a push-to-talk Android app for substation crews. Phones talk over the same Wi-Fi, a hotspot or a direct phone-to-phone link, with no internet needed.";
const OG_IMAGE = `${PHASE_PATH}/og.jpg`;

const sizeLabel = `${Math.round(PHASE_RELEASE.bytes / 1024)} KB`;
const updatedLabel = new Date(PHASE_RELEASE.updated).toLocaleDateString(
  "en-GB",
  { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
);

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PHASE_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: PHASE_PATH,
    siteName: BRAND_NAME,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Phase" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

function PhaseMark() {
  return (
    <svg className="ph__mark" viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M5 24C9.2 12.8 13.4 12.8 17.6 24S26 35.2 30.2 24 38.6 12.8 43 24"
        stroke="var(--phase-tx)"
      />
      <path
        d="M5 24C9.2 35.2 13.4 35.2 17.6 24S26 12.8 30.2 24 38.6 35.2 43 24"
        stroke="var(--phase-rx)"
      />
    </svg>
  );
}

export default function PhasePage() {
  const url = `${SITE_URL}${PHASE_PATH}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: "Phase",
        url,
        description: DESCRIPTION,
        applicationCategory: "CommunicationApplication",
        operatingSystem: PHASE_REQUIRES,
        softwareVersion: PHASE_RELEASE.version,
        fileSize: sizeLabel,
        downloadUrl: `${SITE_URL}${PHASE_APK}`,
        image: `${SITE_URL}${OG_IMAGE}`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        creator: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Engineering",
            item: `${SITE_URL}/engineering`,
          },
          { "@type": "ListItem", position: 3, name: "Phase", item: url },
        ],
      },
    ],
  };

  const facts = [
    { label: "Version", value: PHASE_RELEASE.version },
    { label: "Download", value: `${sizeLabel} APK` },
    { label: "Runs on", value: PHASE_REQUIRES },
    { label: "Updated", value: updatedLabel },
  ];

  return (
    <article className="ph">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />

      <div className="ph__hairline" />

      <header className="ph__hero">
        <div className="ph__bar">
          <Link className="ph__ident" href="/">
            <span className="ph__ident-mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16">
                <rect x="1" y="1" width="6" height="6" fill="var(--accent)" />
                <rect x="9" y="1" width="6" height="6" fill="var(--ink-5)" />
                <rect x="1" y="9" width="6" height="6" fill="var(--ink-5)" />
                <rect x="9" y="9" width="6" height="6" fill="var(--ink-5)" />
              </svg>
            </span>
            <span>
              <span className="ph__ident-name">{BRAND_NAME}</span>
              <span className="ph__ident-note">Back to home</span>
            </span>
          </Link>

          <nav aria-label="Breadcrumb" className="ph__crumbs label">
            <span>Engineering</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Phase</span>
          </nav>
        </div>

        <div className="ph__stage">
          <div className="ph__copy">
            <h1 className="ph__name">
              <PhaseMark />
              <span>Phase</span>
              <span className="ph__sr"> push-to-talk for substation crews</span>
            </h1>

            <p className="ph__dek">
              Push-to-talk for substation crews. Phones talk over the same
              Wi-Fi, a phone hotspot or a direct phone-to-phone link, with no
              internet and no SIM signal.
            </p>

            <div className="ph__get">
              <a
                className="cta cta--primary cta--lg ph__download"
                href={PHASE_APK}
                download="Phase.apk"
                data-cgd-goal="phase_download"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 4.25v11M7.25 10.75 12 15.5l4.75-4.75M5 19.75h14" />
                </svg>
                Download for Android
              </a>
              <span className="ph__get-note">
                {sizeLabel} · {PHASE_REQUIRES}
              </span>
            </div>
          </div>

          <div className="ph__phones">
            {PHASE_SCREENS.map((screen, index) => (
              <figure
                className={`ph__phone ph__phone--${index + 1}`}
                key={screen.src}
              >
                <div className="ph__phone-frame">
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={824}
                    height={1782}
                    sizes="(min-width: 1100px) 240px, (min-width: 700px) 30vw, 62vw"
                    priority={index === 0}
                  />
                </div>
                <figcaption className="label">{screen.cap}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <dl className="ph__facts">
          {facts.map((fact) => (
            <div className="ph__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section className="ph__chapter" aria-labelledby="ph-install">
        <h2 className="ph__chapter-title" id="ph-install">
          Install
        </h2>
        <ol className="ph__steps">
          {PHASE_STEPS.map((step, index) => (
            <li className="ph__step" key={step.lead}>
              <span className="ph__step-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p>
                <strong>{step.lead}</strong> {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ph__chapter" aria-labelledby="ph-what">
        <h2 className="ph__chapter-title" id="ph-what">
          What it does
        </h2>
        <ul className="ph__features">
          {PHASE_FEATURES.map((feature) => (
            <li
              className={`ph__feature ph__feature--${feature.tone}`}
              key={feature.name}
            >
              <h3>{feature.name}</h3>
              <p>{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="ph__chapter" aria-labelledby="ph-check">
        <h2 className="ph__chapter-title" id="ph-check">
          Check the file
        </h2>
        <div className="ph__check">
          <p>
            The SHA-256 of Phase {PHASE_RELEASE.version}. Every update is
            signed with the same key, so it installs over the old one.
          </p>
          <code className="ph__hash">{PHASE_RELEASE.sha256}</code>
        </div>
      </section>

      <footer className="ph__foot">
        <p>
          © {PHASE_RELEASE.updated.slice(0, 4)} {BRAND_NAME}
        </p>
        <Link href="/">Home</Link>
      </footer>
    </article>
  );
}
