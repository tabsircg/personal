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
          <Link href="/services">Services</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{symptom.nameA}</span>
        </nav>

        <header className="svc__head">
          <h1 className="svc__h1">{symptom.seo.h1}</h1>
          <p className="svc__lead lead">{symptom.seo.lead}</p>
        </header>

        <section className="svc__block">
          <p className="svc__quote">{symptom.quote}</p>
          <p className="svc__gain body">{symptom.gain}</p>
        </section>

        <section className="svc__block">
          <div className="svc__block-head">
            <h2 className="svc__block-title">What lands in your accounts</h2>
            <span className="label">{symptom.items.length} DELIVERABLES</span>
          </div>
          <div className="svc__items">
            {symptom.items.map((item) => (
              <div key={item} className="svc__item">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="svc__block">
          <div className="svc__block-head">
            <h2 className="svc__block-title">How it runs</h2>
            <span className="label">{symptom.time}</span>
          </div>
          <ol className="svc__steps">
            {symptom.process.map((step) => (
              <li key={step.name} className="svc__step">
                <span className="svc__step-name body">{step.name}</span>
                <span className="svc__step-detail body">{step.detail}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="svc__terms">
          <div>
            <span className="svc__term-label label">TYPICALLY</span>
            <span className="svc__term-value">{symptom.time}</span>
          </div>
          <div>
            <span className="svc__term-label label">FIXED PRICE FROM</span>
            <span className="svc__term-value">{symptom.price}</span>
          </div>
          <a
            className="cta cta--primary"
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
              `${symptom.subj} - enquiry`,
            )}`}
          >
            [ START WITH THIS → ]
          </a>
        </section>

        <section className="svc__block">
          <div className="svc__block-head">
            <h2 className="svc__block-title">Before you ask</h2>
          </div>
          <div className="svc__faq">
            {symptom.faq.map((row) => (
              <div key={row.q} className="svc__faq-item">
                <h3 className="svc__faq-q">{row.q}</h3>
                <p className="svc__faq-a body">{row.a}</p>
                <div className="svc__faq-tags label">
                  <span>{row.d1}</span>
                  <span>{row.d2}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="svc__block">
          <div className="svc__block-head">
            <h2 className="svc__block-title">Other things I do</h2>
          </div>
          <div className="svc__grid">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="svc__card"
              >
                <h3 className="svc__card-name">
                  {other.nameA} {other.nameB}
                </h3>
                <p className="svc__card-desc body">{other.seo.lead}</p>
                <div className="svc__card-meta label">
                  <span>{other.time}</span>
                  <span>FROM {other.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
