import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SYMPTOMS } from "@/content/services";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/identity";
import "@/components/sections/services/services.css";
import "../services-page.css";

const AMOUNT_PATTERN = /[^0-9]/g;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SYMPTOMS.map((symptom) => ({ slug: symptom.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const symptom = SYMPTOMS.find((s) => s.slug === slug);
  if (!symptom) return {};

  const title = `${symptom.seo.title} - ${BRAND_NAME}`;
  const url = `/services/${symptom.slug}`;

  return {
    title,
    description: symptom.seo.description,
    keywords: symptom.seo.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: symptom.seo.description,
      type: "website",
      url,
      siteName: BRAND_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: symptom.seo.description,
    },
  };
}

export default async function ServiceDetail({ params }: Params) {
  const { slug } = await params;
  const symptom = SYMPTOMS.find((s) => s.slug === slug);
  if (!symptom) notFound();

  const url = `${SITE_URL}/services/${symptom.slug}`;
  const others = SYMPTOMS.filter((s) => s.slug !== symptom.slug);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: symptom.seo.title,
        description: symptom.gain,
        serviceType: symptom.seo.serviceType,
        provider: { "@id": PERSON_ID },
        url,
        mainEntityOfPage: url,
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${symptom.seo.title} deliverables`,
          itemListElement: symptom.items.map((item) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item },
          })),
        },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: Number(symptom.price.replace(AMOUNT_PATTERN, "")),
            priceCurrency: "USD",
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: symptom.faq.map((row) => ({
          "@type": "Question",
          name: row.q,
          acceptedAnswer: { "@type": "Answer", text: row.a },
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
          {
            "@type": "ListItem",
            position: 3,
            name: symptom.seo.title,
            item: url,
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
              <Link href="/services">SERVICES</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{symptom.nameA}</span>
            </nav>

            <h1 className="services__title">
              {symptom.seo.h1} <span>{symptom.seo.h1Accent}</span>
            </h1>

            <p className="svcp__lede">{symptom.seo.lead}</p>

            <div className="services__divider-1" />

            <div className="svcp__main">
              <aside className="svcp__aside">
                <div className="svcp__badge">
                  <span className="services__symptom-name-a">
                    {symptom.nameA}
                  </span>
                  <span className="services__symptom-name-b">
                    {symptom.nameB}
                  </span>
                  <span className="services__dial-divider" />
                </div>

                <span className="svcp__region-label">THE SYMPTOM</span>
                <p className="services__quote svcp__quote">{symptom.quote}</p>
              </aside>

              <div className="svcp__body">
                <p className="services__gain svcp__gain">{symptom.gain}</p>

                <div className="services__items-section svcp__items">
                  <div className="services__items-label">
                    WHAT LANDS IN YOUR ACCOUNTS
                  </div>
                  <div className="services__items-grid">
                    {symptom.items.map((item) => (
                      <div key={item} className="services__item">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="services__pricing-section svcp__pricing">
                  <div className="services__pricing-row">
                    <div className="services__time-block">
                      <div className="services__time-label">TYPICALLY</div>
                      <div className="services__time-value">{symptom.time}</div>
                    </div>
                    <div className="services__price-block">
                      <div className="services__price-label">
                        FIXED PRICE FROM
                      </div>
                      <div className="services__price-value">
                        {symptom.price}
                      </div>
                    </div>
                    <div className="services__cta-container">
                      <a
                        className="cta cta--primary"
                        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                          `${symptom.subj} - enquiry`,
                        )}`}
                      >
                        [ START WITH THIS → ]
                      </a>
                    </div>
                  </div>

                  <div className="services__benefits-row">
                    <span>12H REPLY</span>
                    <span className="services__benefit-divider" />
                    <span>FIXED PRICE</span>
                    <span className="services__benefit-divider" />
                    <span>30-DAY BUG COVER</span>
                    <span className="services__benefit-divider" />
                    <span>REFUNDABLE START</span>
                  </div>
                </div>
              </div>
            </div>

            <section className="svcp__region">
              <span className="svcp__region-label">HOW IT RUNS</span>
              <ol className="svcp__steps">
                {symptom.process.map((step, index) => (
                  <li key={step.name} className="svcp__step">
                    <span className="svcp__step-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="svcp__step-name">{step.name}</h2>
                    <p className="svcp__step-detail">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="services__faq-wrapper svcp__faq">
              <div className="services__faq-header">
                <span className="services__faq-header-label">
                  BEFORE YOU ASK
                </span>
              </div>

              <div className="services__faq-box">
                {symptom.faq.map((row) => (
                  <div key={row.q} className="svcp__faq-item">
                    <div className="services__faq-question">
                      <h2 className="services__faq-q-text">{row.q}</h2>
                    </div>
                    <div className="services__faq-answer-wrapper">
                      <div className="services__faq-answer">
                        <p className="services__faq-answer-text">{row.a}</p>
                      </div>
                    </div>
                    <div className="svcp__faq-tags">
                      <span>{row.d1}</span>
                      <span>{row.d2}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="svcp__region">
              <span className="svcp__region-label">THE OTHER THREE</span>
              <div className="svcp__more">
                {others.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="svcp__more-link"
                  >
                    <span className="svcp__more-name">
                      {other.nameA} {other.nameB}
                    </span>
                    <span className="svcp__more-meta">
                      {other.time} · FROM {other.price}
                    </span>
                    <span className="svcp__more-desc">{other.seo.lead}</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
