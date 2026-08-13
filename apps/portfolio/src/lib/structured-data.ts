import { SYMPTOMS } from "@/content/services";
import { projectsData } from "@/content/projects";
import { skills } from "@/content/skills";
import { testimonials } from "@/content/voice";
import { products } from "@/content/footer";

const SITE_URL = "https://tabsircg.com";
const BRAND_ALIASES = ["tabsircg", "TabsirCG", "Tabsir", "tabsircg.com"];
const EMAIL = "hello@tabsircg.com";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const SOCIAL_PROFILES = [
  "https://github.com/tabsircg",
  "https://x.com/tabsircg",
  "https://facebook.com/tabsircg",
];

const AMOUNT_PATTERN = /[^0-9]/g;

const externalUrl = (href: string) =>
  href.startsWith("http") ? href : undefined;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Tabsir CG",
  alternateName: BRAND_ALIASES,
  url: SITE_URL,
  mainEntityOfPage: SITE_URL,
  jobTitle: "Full-Stack Developer",
  email: `mailto:${EMAIL}`,
  image: `${SITE_URL}/headshot.webp`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: SOCIAL_PROFILES,
  knowsAbout: skills.map((skill) => skill.name),
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "Tabsir CG",
  alternateName: BRAND_ALIASES,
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

const services = SYMPTOMS.map((symptom) => ({
  "@type": "Service",
  name: `${symptom.nameA} ${symptom.nameB}`,
  description: symptom.gain,
  serviceType: symptom.nameA,
  provider: { "@id": PERSON_ID },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${symptom.nameA} deliverables`,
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
}));

const faqPage = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: SYMPTOMS.flatMap((symptom) =>
    symptom.faq.map((row) => ({
      "@type": "Question",
      name: row.q,
      acceptedAnswer: { "@type": "Answer", text: row.a },
    })),
  ),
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
    profilePage,
    ...services,
    faqPage,
    projectList,
    productList,
    ...reviews,
  ],
};
