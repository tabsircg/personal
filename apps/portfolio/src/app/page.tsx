import { ClickBurst } from "@/components/portfolio/click-burst";
import { Hero } from "@/components/portfolio/hero";
import { Endorsement } from "@/components/portfolio/endorsement";
import { About } from "@/components/portfolio/about";
import { Stack } from "@/components/portfolio/stack";
import { Services } from "@/components/portfolio/services";
import { Work } from "@/components/portfolio/work";
import { Voices } from "@/components/portfolio/voices";
import { Writing } from "@/components/portfolio/writing";
import { getPageData } from "@/lib/pageData";
import { getRecentBlogs } from "@/lib/posts";
import { Header } from "@/components/portfolio/header";
import type { Metadata } from "next";
import {
  BRAND_NAME,
  LEGAL_ENTITY_NAME,
  NAME_ALIASES,
  ORGANIZATION_ID,
  PERSON_ID,
  PERSON_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/identity";

const FALLBACK_TITLE = "Full-Stack Developer (React, Next.js, Node) — Tabsir CG";
const FALLBACK_DESCRIPTION =
  "Full-stack developer in React, Next.js and Node. I build production web apps for agencies and startups, solo and end to end. Two years shipping, including a SaaS in production.";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getPageData();
  const title = pageData.title || FALLBACK_TITLE;
  const description = pageData.description || FALLBACK_DESCRIPTION;

  return {
    title,
    description,
    ...(pageData.keywords.length ? { keywords: pageData.keywords } : {}),
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      url: "/",
      siteName: BRAND_NAME,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.jpg"],
    },
  };
}

export default async function Home() {
  const [pageData, recent] = await Promise.all([
    getPageData(),
    getRecentBlogs(4),
  ]);

  const activeProjects = pageData.projects.filter((p) => p.isActive);
  const activeSkills = pageData.skills.filter((g) => g.isActive);
  const activeStats = pageData.heroStats
    .slice()
    .sort((a, b) => a.order - b.order);

  const endorsement = pageData.testimonials.find(
    (t) => t.isActive && t.displaySlot === "endorsement",
  );
  const voices = pageData.testimonials.find(
    (t) => t.isActive && t.displaySlot === "voices",
  );

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: BRAND_NAME,
        alternateName: NAME_ALIASES,
        description: pageData.description || undefined,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PERSON_NAME,
        alternateName: NAME_ALIASES,
        url: SITE_URL,
        mainEntityOfPage: SITE_URL,
        jobTitle: "Full-Stack Developer",
        description: pageData.description || undefined,
        image: pageData.profilePicture || undefined,
        ...(pageData.contact.email
          ? { email: `mailto:${pageData.contact.email}` }
          : {}),
        sameAs: pageData.contact.social.map((s) => s.url).filter(Boolean),
        knowsAbout: pageData.skills.flatMap((g) => g.skills.map((s) => s.name)),
        worksFor: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: pageData.studioName || LEGAL_ENTITY_NAME,
        alternateName: NAME_ALIASES,
        url: SITE_URL,
        ...(pageData.contact.email
          ? { email: `mailto:${pageData.contact.email}` }
          : {}),
        founder: { "@id": PERSON_ID },
        sameAs: pageData.contact.social.map((s) => s.url).filter(Boolean),
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: pageData.title || BRAND_NAME,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <ClickBurst />

      <Header resume={pageData.resume} />

      <Hero stats={activeStats} />
      <Endorsement testimonial={endorsement} />
      <Work projects={activeProjects} />
      <Voices testimonial={voices} />
      <Services />
      <About text={pageData.aboutText} photo={pageData.profilePicture} />
      <Stack groups={activeSkills} />
      <Writing posts={recent.items} />
    </>
  );
}
