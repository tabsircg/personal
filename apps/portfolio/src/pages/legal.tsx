import { LEGAL_PAGES, type LegalPage } from "@/content/legal";
import type { Page } from "@/document";
import { BRAND_NAME } from "@/lib/identity";

function Legal({ title, lastUpdated, sections }: LegalPage) {
  return (
    <div className="legal">
      <h1>{title}</h1>
      <p className="legal__updated">Last updated: {lastUpdated}</p>

      {sections.map((section) => (
        <section>
          <h2>{section.title}</h2>
          {[section.content].flat().map((paragraph) => (
            <p>{paragraph}</p>
          ))}
        </section>
      ))}

      <div className="legal__note">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <p>
          Individual products and services operated by TabsirCG Web & AI
          Solutions LLC may have their own additional terms, privacy policies,
          and refund policies. Where product-specific policies exist, they take
          precedence over these general policies for that product.
        </p>
      </div>
    </div>
  );
}

export const legalPages = LEGAL_PAGES.map((page): Page => ({
  path: page.path,
  bundle: "legal",
  title: `${page.title} - ${BRAND_NAME}`,
  description: page.description,
  body: <Legal {...page} />,
}));
