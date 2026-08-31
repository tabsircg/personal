import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SYMPTOMS } from "@/content/services";
import {
  BRAND_NAME,
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/identity";
import { symptomDraft } from "@/lib/contact";
import "@/components/sections/services/services.css";
import "../services-page.css";

const AMOUNT_PATTERN = /[^0-9]/g;

type Params = { params: Promise<{ slug: string }> };

type ChapterProps = {
  title: string;
  surface?: "paper" | "offer";
  className?: string;
  children: React.ReactNode;
};

function Chapter({ title, surface, className, children }: ChapterProps) {
  const classes = [
    "svcp__chapter",
    surface ? `svcp__chapter--${surface}` : "",
    surface === "offer" ? "ink-invert" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      <h2 className="svcp__chapter-title">{title}</h2>
      <div className="svcp__chapter-body">{children}</div>
    </section>
  );
}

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

            <header className="svcp__masthead">
              <h1 className="services__title">
                {symptom.seo.h1} <span>{symptom.seo.h1Accent}</span>
              </h1>

              <p className="svcp__lede">{symptom.seo.lead}</p>

              <div className="svcp__facts">
                <span className="svcp__fact">
                  TYPICALLY <b>{symptom.time}</b>
                </span>
                <span className="svcp__fact">
                  FIXED PRICE FROM <b>{symptom.price}</b>
                </span>
                <span className="svcp__fact">
                  REPLY IN <b>12 HOURS</b>
                </span>
              </div>
            </header>

            <Chapter title="The symptom">
              <div className="svcp__symptom">
                <p className="svcp__quote">{symptom.quote}</p>
                <p className="svcp__gain">{symptom.gain}</p>
              </div>
            </Chapter>

            <Chapter title="What lands in your accounts" surface="paper">
              <div className="services__items-grid svcp__items">
                {symptom.items.map((item) => (
                  <div key={item} className="services__item">
                    {item}
                  </div>
                ))}
              </div>
            </Chapter>

            <Chapter title="How it runs">
              <ol className="svcp__steps">
                {symptom.process.map((step) => (
                  <li key={step.name} className="svcp__step">
                    <h3 className="svcp__step-name">{step.name}</h3>
                    <p className="svcp__step-detail">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </Chapter>

            <Chapter title="The terms" surface="offer" className="svcp__terms">
              <div className="svcp__terms-grid">
                <div className="services__time-block">
                  <div className="services__time-label">TYPICALLY</div>
                  <div className="services__time-value">{symptom.time}</div>
                </div>
                <div className="services__price-block">
                  <div className="services__price-label">FIXED PRICE FROM</div>
                  <div className="services__price-value">{symptom.price}</div>
                </div>
                <div className="services__cta-container">
                  <Link
                    className="cta cta--primary"
                    href={symptomDraft(symptom.subj)}
                    data-cgd-goal="contact_email"
                    data-cgd-goal-source="service_detail"
                    data-cgd-goal-service={symptom.slug}
                  >
                    [ START WITH THIS → ]
                  </Link>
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
            </Chapter>

            <Chapter title="Before you ask" surface="paper">
              <div className="svcp__faq">
                {symptom.faq.map((row) => (
                  <div key={row.q} className="svcp__faq-item">
                    <div className="services__faq-question">
                      <h3 className="services__faq-q-text">{row.q}</h3>
                    </div>
                    <div className="services__faq-answer-wrapper">
                      <div className="services__faq-answer">
                        <p className="services__faq-answer-text">{row.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Chapter>

            <Chapter title="The other three">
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
            </Chapter>
          </div>
        </div>
      </div>
    </article>
  );
}
