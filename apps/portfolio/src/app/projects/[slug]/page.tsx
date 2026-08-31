import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudy } from "@/content/case-studies";
import type {
  Band,
  BandChart,
  Block,
  Chapter,
  Figure,
  Stat,
} from "@/content/case-studies/types";
import {
  BRAND_NAME,
  PERSON_ID,
  PERSON_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/identity";
import { caseStudyDraft } from "@/lib/contact";
import { CaseStudyIsland } from "./island";
import "./case-study.css";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const { seo } = study;
  const path = `/projects/${study.slug}`;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: path },
    openGraph: {
      title: seo.title,
      description: seo.description,
      type: "article",
      url: path,
      siteName: BRAND_NAME,
      publishedTime: seo.published,
      authors: [PERSON_NAME],
      images: [{ url: seo.image, width: 1200, height: 630, alt: seo.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.image],
    },
  };
}

function statText(stat: Stat) {
  const dec = stat.dec ?? 0;
  return stat.n.toLocaleString("en-US", {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  });
}

function StatValue({ stat }: { stat: Stat }) {
  return (
    <span className="cs__stat-value">
      {stat.prefix}
      <span data-count={stat.n} data-dec={stat.dec ?? 0}>
        {statText(stat)}
      </span>
      {stat.unit ? <span className="cs__stat-unit">{stat.unit}</span> : null}
    </span>
  );
}

function Chart({ chart }: { chart: BandChart }) {
  const { series, ticks, ariaLabel } = chart;
  const top = Math.max(...series) * 1.04;
  const points = series.map((value, i) => {
    const x = 20 + (i / (series.length - 1)) * 960;
    const y = 20 + (1 - value / top) * 220;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <div className="cs__chart">
      <svg
        viewBox="0 0 1000 260"
        preserveAspectRatio="none"
        role="img"
        aria-label={ariaLabel}
      >
        {[20, 90, 160, 240].map((y) => (
          <line
            key={y}
            x1="20"
            y1={y}
            x2="980"
            y2={y}
            className={y === 240 ? "cs__chart-axis" : "cs__chart-grid"}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <polygon
          className="cs__chart-fill"
          points={`${points.join(" ")} 980,240 20,240`}
        />
        <polyline
          className="cs__chart-line"
          points={points.join(" ")}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="cs__chart-ticks" aria-hidden="true">
        {ticks.map((tick) => (
          <span key={tick}>{tick}</span>
        ))}
      </div>
    </div>
  );
}

function ResultsBand({ band }: { band: Band }) {
  return (
    <section className="cs__band" aria-labelledby="cs-band">
      <div className="cs__inner">
        <h2 className="cs__band-title" id="cs-band" data-reveal>
          {band.title}
        </h2>
        <div
          className={`cs__band-grid${band.chart ? " cs__band-grid--split" : ""}`}
        >
          <dl className="cs__stats" data-reveal>
            {band.stats.map((stat) => (
              <div className="cs__stat" key={stat.label}>
                <dd>
                  <StatValue stat={stat} />
                </dd>
                <dt>{stat.label}</dt>
              </div>
            ))}
          </dl>
          {band.chart ? (
            <div className="cs__chart-col" data-reveal>
              <div className="cs__stat cs__stat--wide">
                <StatValue stat={band.chart.headline} />
                <span className="cs__stat-label">
                  {band.chart.headline.label}
                </span>
              </div>
              <Chart chart={band.chart} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function Fig({ fig, ratio }: { fig: Figure; ratio?: string }) {
  return (
    <figure className="cs__fig" data-reveal>
      <div
        className="cs__fig-frame"
        style={ratio ? { aspectRatio: ratio } : undefined}
      >
        <Image
          src={fig.src}
          alt={fig.alt}
          width={fig.w}
          height={fig.h}
          sizes="(min-width: 1100px) 780px, 100vw"
        />
      </div>
      <figcaption>{fig.cap}</figcaption>
    </figure>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.k) {
    case "prose":
      return (
        <p className="cs__prose" data-reveal>
          {block.text}
        </p>
      );

    case "figure":
      return (
        <Fig fig={block.fig} {...(block.ratio ? { ratio: block.ratio } : {})} />
      );

    case "figures":
      return (
        <div className="cs__figs" data-reveal>
          {block.items.map((item) => (
            <Fig key={item.src} fig={item} />
          ))}
        </div>
      );

    case "decisions":
      return (
        <div className="cs__decisions" data-reveal>
          {block.rows.map((row) => (
            <div className="cs__decision" key={row.choice}>
              <div>
                <h3 className="cs__decision-choice">{row.choice}</h3>
                <p className="cs__decision-against">{row.against}</p>
              </div>
              <p className="cs__decision-why">{row.why}</p>
            </div>
          ))}
        </div>
      );

    case "matrix":
      return (
        <div className="cs__matrix-wrap" data-reveal>
          <table className="cs__matrix">
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th scope="col" key={cell}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.need}>
                  <th scope="row">{row.need}</th>
                  {row.cells.map((cell, i) => (
                    <td key={`${row.need}-${i}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "flow":
      return (
        <div className="cs__flow-wrap" data-reveal>
          <p className="cs__flow-label">{block.label}</p>
          <ol className="cs__flow">
            {block.steps.map((step, i) => (
              <li className="cs__flow-step" key={`${step.name}-${i}`}>
                <span className="cs__flow-name">{step.name}</span>
                <span className="cs__flow-note">{step.note}</span>
              </li>
            ))}
          </ol>
        </div>
      );

    case "specs":
      return (
        <dl className="cs__specs" data-reveal>
          {block.rows.map((row) => (
            <div className="cs__spec" key={row.value}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      );

    case "quote":
      return (
        <figure className="cs__quote" data-reveal>
          <blockquote>
            <p>{`“${block.text}”`}</p>
          </blockquote>
          <figcaption>
            {block.portrait ? (
              <Image
                className="cs__quote-portrait"
                src={block.portrait.src}
                alt={block.portrait.alt}
                width={56}
                height={56}
              />
            ) : null}
            <span>
              <cite>{block.who}</cite>
              <span className="cs__quote-role">{block.role}</span>
            </span>
          </figcaption>
        </figure>
      );
  }
}

function ChapterView({ chapter }: { chapter: Chapter }) {
  return (
    <section className="cs__chapter" aria-labelledby={`cs-${chapter.id}`}>
      <div className="cs__chapter-grid">
        <div className="cs__chapter-rail">
          <div className="cs__chapter-sticky" data-reveal>
            <h2 className="cs__chapter-title" id={`cs-${chapter.id}`}>
              {chapter.title}
            </h2>
            <p className="cs__chapter-kicker">{chapter.kicker}</p>
          </div>
        </div>
        <div className="cs__chapter-body">
          {chapter.blocks.map((block, i) => (
            <BlockView block={block} key={`${chapter.id}-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const url = `${SITE_URL}/projects/${study.slug}`;
  const { seo } = study;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: seo.title,
        description: seo.description,
        author: { "@id": PERSON_ID },
        datePublished: seo.published,
        dateModified: seo.published,
        image: `${SITE_URL}${seo.image}`,
        mainEntityOfPage: url,
        isPartOf: { "@id": WEBSITE_ID },
        articleSection: study.chapters.map((chapter) => chapter.title),
        ...(seo.app ? { about: { "@id": `${url}#app` } } : {}),
      },
      ...(seo.app
        ? [
            {
              "@type": "SoftwareApplication",
              "@id": `${url}#app`,
              name: seo.app.name,
              url: seo.app.url,
              applicationCategory: seo.app.category,
              operatingSystem: "Web",
              description: seo.app.description,
              creator: { "@id": PERSON_ID },
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: seo.app?.name ?? study.slug,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <article className="cs">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />

      <div className="cs__hairline" />

      <header className="cs__hero">
        <canvas
          className="cs__hero-field"
          data-ref="field"
          aria-hidden="true"
        />
        <div className="cs__hero-scrim" aria-hidden="true" />

        <div className="cs__hero-bar">
          <Link className="cs__ident" href="/#projects">
            <span className="cs__ident-mark" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16">
                <rect x="1" y="1" width="6" height="6" fill="var(--accent)" />
                <rect x="9" y="1" width="6" height="6" fill="var(--ink-5)" />
                <rect x="1" y="9" width="6" height="6" fill="var(--ink-5)" />
                <rect x="9" y="9" width="6" height="6" fill="var(--ink-5)" />
              </svg>
            </span>
            <span>
              <span className="cs__ident-name">{BRAND_NAME}</span>
              <span className="cs__ident-note">Back to all projects</span>
            </span>
          </Link>

          <div className="cs__ident cs__ident--client">
            <span>
              <span className="cs__ident-name">{study.client.name}</span>
              <span className="cs__ident-note">{study.client.note}</span>
            </span>
            {study.client.photo ? (
              <Image
                className="cs__ident-photo"
                src={study.client.photo.src}
                alt={study.client.photo.alt}
                width={42}
                height={42}
              />
            ) : (
              <span className="cs__ident-mark" aria-hidden="true">
                {study.client.monogram}
              </span>
            )}
          </div>
        </div>

        <div className="cs__hero-foot">
          <div className="cs__hero-head">
            <h1 className="cs__name">
              <span className="cs__name-a">{study.wordmark.a}</span>
              <span className="cs__name-b">{study.wordmark.b}</span>
              <span className="cs__sr">{` ${study.srTitle}`}</span>
            </h1>
            <p className="cs__dek">{study.dek}</p>
          </div>

          <dl className="cs__facts">
            {study.facts.map((fact) => (
              <div className="cs__fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {study.band ? <ResultsBand band={study.band} /> : null}

      {study.chapters.map((chapter) => (
        <ChapterView chapter={chapter} key={chapter.id} />
      ))}

      <nav className="cs__actions" aria-label="Continue">
        <Link className="cs__action" href={study.next.href}>
          <span className="cs__action-kicker">{study.next.kicker}</span>
          <span className="cs__action-head">
            <span className="cs__action-name">{study.next.name}</span>
            <span className="cs__action-arrow" aria-hidden="true">
              →
            </span>
          </span>
          <span className="cs__action-note">{study.next.note}</span>
        </Link>
        <Link className="cs__action cs__action--cta" href={study.cta.href}>
          <span className="cs__action-kicker">{study.cta.kicker}</span>
          <span className="cs__action-head">
            <span className="cs__action-name">{study.cta.name}</span>
            <span className="cs__action-arrow" aria-hidden="true">
              →
            </span>
          </span>
          <span className="cs__action-note">{study.cta.note}</span>
        </Link>
      </nav>

      <footer className="cs__foot">
        <p>
          © {new Date(seo.published).getFullYear()} {BRAND_NAME}
        </p>
        <div className="cs__foot-links">
          <Link href="/#projects">All work</Link>
          {study.writeUp ? (
            <Link href={study.writeUp.href}>{study.writeUp.label}</Link>
          ) : null}
          <Link
            href={caseStudyDraft(`${study.wordmark.a}${study.wordmark.b}`)}
            data-cgd-goal="contact_email"
            data-cgd-goal-source="case_study"
            data-cgd-goal-project={slug}
          >
            Contact
          </Link>
        </div>
      </footer>

      <CaseStudyIsland />
    </article>
  );
}
