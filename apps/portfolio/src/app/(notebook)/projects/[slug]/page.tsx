import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Letters } from "@/components/home/letters";
import { LiveLink } from "@/components/home/live-link";
import { Marked, withoutMarks } from "@/components/home/marked";
import { NoteBlock } from "@/components/home/note-block";
import { PenMark } from "@/components/home/pen-mark";
import { ProjectActions } from "@/components/home/project-actions";
import { TurnLink } from "@/components/home/turn-link";
import { CASE_STUDIES, getCaseStudy } from "@/content/case-studies";
import type { CaseStudy } from "@/content/case-studies";
import {
  BRAND_NAME,
  PERSON_ID,
  PERSON_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/identity";
import "./case-study.css";

type Params = { params: Promise<{ slug: string }> };

export const generateStaticParams = () =>
  CASE_STUDIES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  const { title, description, published, image } = study.seo;
  const path = `/projects/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "article",
      url: path,
      siteName: BRAND_NAME,
      publishedTime: published,
      authors: [PERSON_NAME],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

const graphOf = (study: CaseStudy) => {
  const url = `${SITE_URL}/projects/${study.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: study.seo.title,
        description: study.seo.description,
        author: { "@id": PERSON_ID },
        datePublished: study.seo.published,
        dateModified: study.seo.published,
        image: `${SITE_URL}${study.seo.image}`,
        mainEntityOfPage: url,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}#app` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: study.name,
        url: study.live.href,
        applicationCategory: study.seo.category,
        operatingSystem: study.seo.system,
        description: withoutMarks(study.intro),
        creator: { "@id": PERSON_ID },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: study.name, item: url },
        ],
      },
    ],
  };
};

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const next = CASE_STUDIES[CASE_STUDIES.indexOf(study) + 1];

  return (
    <article className="note">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graphOf(study)).replace(/</g, "\\u003c"),
        }}
      />

      <header className="home__intro">
        <h1>
          <span className="home__spoken">{study.name}</span>
          <span className="home__line" aria-hidden="true">
            <Letters text={study.name} />
            <PenMark id={`${slug}-title`} shape="underline" />
          </span>
        </h1>
        <p className="note__live">
          <LiveLink id={slug} live={study.live} />
        </p>
        <p>
          <Marked text={study.intro} />
        </p>
        {study.source ? (
          <ProjectActions
            slug={slug}
            name={study.name}
            source={study.source}
            hasStudyLink={false}
          />
        ) : null}
      </header>

      <dl className="note__facts">
        {study.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      {study.sections.map((section, index) => (
        <section className="note__section" key={section.title}>
          <h2>{section.title}</h2>
          {section.blocks.map((block, position) => (
            <NoteBlock
              key={`${block.kind}-${position}`}
              id={`${slug}-${index}-${position}`}
              block={block}
            />
          ))}
        </section>
      ))}

      {study.more ? (
        <p className="note__more">
          <Link href={study.more.href}>{study.more.label}</Link>
        </p>
      ) : null}

      <nav className="note__end" aria-label="More case studies">
        <TurnLink href="/#work">Back to all work</TurnLink>
        {next ? (
          <TurnLink href={`/projects/${next.slug}`}>Next: {next.name}</TurnLink>
        ) : (
          <TurnLink href="/#contact">Email me</TurnLink>
        )}
      </nav>
    </article>
  );
}
