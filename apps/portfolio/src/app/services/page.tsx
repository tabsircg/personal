import type { Metadata } from "next";
import Link from "next/link";
import { SYMPTOMS } from "@/content/services";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/identity";
import "./services-page.css";

const TITLE = `Web & SaaS Development Services - ${BRAND_NAME}`;
const DESCRIPTION =
  "Custom SaaS development, startup MVP builds, Figma to React, AI workflow automation and code audits. Fixed price per project, no retainer.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/services",
    siteName: BRAND_NAME,
  },
};

export default function ServicesHub() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/services#page`,
        url: `${SITE_URL}/services`,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/services#list`,
        name: "Services",
        itemListElement: SYMPTOMS.map((symptom, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/services/${symptom.slug}`,
          name: `${symptom.nameA} ${symptom.nameB}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services`,
          },
        ],
      },
    ],
  };

  return (
    <div className="plate">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />

      <article className="svc">
        <nav aria-label="Breadcrumb" className="svc__crumbs label">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Services</span>
        </nav>

        <header className="svc__head">
          <h1 className="svc__h1">Web and SaaS development services.</h1>
          <p className="svc__lead lead">
            Four things people hire me for. Every one is a fixed price agreed
            before I start, run solo end to end, and handed over in your
            accounts.
          </p>
        </header>

        <div className="svc__grid">
          {SYMPTOMS.map((symptom) => (
            <Link
              key={symptom.slug}
              href={`/services/${symptom.slug}`}
              className="svc__card"
            >
              <h2 className="svc__card-name">
                {symptom.nameA} {symptom.nameB}
              </h2>
              <p className="svc__card-desc body">{symptom.gain}</p>
              <div className="svc__card-meta label">
                <span>{symptom.time}</span>
                <span>FROM {symptom.price}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="svc__close">
          <p className="svc__close-text body">
            Not sure which one fits? Send the symptom in one sentence and you
            get a scope and a price back, not a sales call.
          </p>
          <a className="cta cta--primary" href={`mailto:${CONTACT_EMAIL}`}>
            [ DESCRIBE THE PROBLEM → ]
          </a>
        </div>
      </article>
    </div>
  );
}
