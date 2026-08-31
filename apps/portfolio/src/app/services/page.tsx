import type { Metadata } from "next";
import Link from "next/link";
import { SYMPTOMS } from "@/content/services";
import {
  BRAND_NAME,
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/identity";
import { DRAFTS } from "@/lib/contact";
import "@/components/sections/services/services.css";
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
          name: symptom.seo.title,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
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
    <article className="plate plate--light services svcp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />

      <div className="services__inner">
        <div className="services__container">
          <div className="services__gradient-bg" />

          <div className="services__content">
            <nav aria-label="Breadcrumb" className="svcp__crumbs">
              <Link href="/">HOME</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">SERVICES</span>
            </nav>

            <header className="svcp__masthead">
              <h1 className="services__title">
                FOUR SYMPTOMS, <span>FOUR FIXES.</span>
              </h1>

              <p className="svcp__lede">
                Every one is a fixed price agreed before I start, run solo end
                to end, and handed over in your accounts. Pick the one that
                sounds like your week.
              </p>
            </header>

            <section className="svcp__chapter svcp__chapter--paper">
              <h2 className="svcp__chapter-title">Pick a symptom</h2>
              <div className="svcp__chapter-body">
                <div className="svcp__catalog">
                  {SYMPTOMS.map((symptom, index) => (
                    <Link
                      key={symptom.slug}
                      href={`/services/${symptom.slug}`}
                      className="svcp__entry"
                    >
                      <span className="svcp__entry-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="svcp__entry-main">
                        <h3 className="svcp__entry-name">
                          {symptom.nameA} <span>{symptom.nameB}</span>
                        </h3>
                        <span className="svcp__entry-desc">
                          {symptom.seo.lead}
                        </span>
                      </span>
                      <span className="svcp__entry-terms">
                        <span className="svcp__entry-time">{symptom.time}</span>
                        <span className="svcp__entry-price">
                          FROM {symptom.price}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <div className="services__footer-section">
              <span className="services__footer-text">
                Not sure which one fits? Send the symptom in one sentence and
                you get a scope and a price back, not a sales call.
              </span>
              <Link
                href={DRAFTS.servicesIndex}
                className="services__footer-link"
                data-cgd-goal="contact_email"
                data-cgd-goal-source="services_index"
              >
                HELLO@TABSIRCG.COM
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
