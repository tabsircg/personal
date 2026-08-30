import { SYMPTOMS } from "@/content/services";
import { projectsData } from "@/content/projects";
import { skills } from "@/content/skills";
import { testimonials } from "@/content/voice";
import { products } from "@/content/footer";

import {
  BRAND_NAME,
  CONTACT_EMAIL,
  LEGAL_ADDRESS,
  LEGAL_ENTITY_NAME,
  NAME_ALIASES,
  ORGANIZATION_ID,
  PERSON_ID,
  PERSON_NAME,
  SITE_URL,
  SOCIAL_URLS,
  WEBSITE_ID,
} from "@/lib/identity";

const SOCIAL_PROFILES = [
  SOCIAL_URLS.github,
  SOCIAL_URLS.x,
  SOCIAL_URLS.facebook,
];

const externalUrl = (href: string) =>
  href.startsWith("http") ? href : undefined;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON_NAME,
  alternateName: NAME_ALIASES,
  url: SITE_URL,
  mainEntityOfPage: SITE_URL,
  jobTitle: "Full-Stack Developer",
  email: `mailto:${CONTACT_EMAIL}`,
  image: `${SITE_URL}/headshot.webp`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: SOCIAL_PROFILES,
  knowsAbout: skills.map((skill) => skill.name),
  worksFor: { "@id": ORGANIZATION_ID },
};

const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: LEGAL_ENTITY_NAME,
  alternateName: NAME_ALIASES,
  url: SITE_URL,
  email: `mailto:${CONTACT_EMAIL}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: LEGAL_ADDRESS.street,
    addressLocality: LEGAL_ADDRESS.locality,
    addressRegion: LEGAL_ADDRESS.region,
    postalCode: LEGAL_ADDRESS.postalCode,
    addressCountry: LEGAL_ADDRESS.country,
  },
  founder: { "@id": PERSON_ID },
  sameAs: SOCIAL_PROFILES,
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: BRAND_NAME,
  alternateName: NAME_ALIASES,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

const profilePage = {
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  url: SITE_URL,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
};

const serviceList = {
  "@type": "ItemList",
  "@id": `${SITE_URL}/#services`,
  name: "Services",
  itemListElement: SYMPTOMS.map((symptom, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${SITE_URL}/services/${symptom.slug}`,
    name: symptom.seo.title,
  })),
};

const projectList = {
  "@type": "ItemList",
  "@id": `${SITE_URL}/#projects`,
  name: "Products and client work in production",
  itemListElement: projectsData.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: project.name,
      description: project.dek,
      applicationCategory: "WebApplication",
      operatingSystem: "Web",
      creator: { "@id": PERSON_ID },
      keywords: project.stack.join(", "),
      ...(externalUrl(project.href) ? { url: externalUrl(project.href) } : {}),
    },
  })),
};

const productList = {
  "@type": "ItemList",
  "@id": `${SITE_URL}/#products`,
  name: "Open source and side products",
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: product.name,
      description: product.desc,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      creator: { "@id": PERSON_ID },
      ...(externalUrl(product.url) ? { url: externalUrl(product.url) } : {}),
    },
  })),
};

const reviews = testimonials.map((voice) => ({
  "@type": "Review",
  itemReviewed: { "@id": PERSON_ID },
  reviewBody: voice.lines.map((line) => line.text).join(" "),
  author: { "@type": "Person", name: voice.name },
}));

export const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    website,
    person,
    organization,
    profilePage,
    serviceList,
    projectList,
    productList,
    ...reviews,
  ],
};
