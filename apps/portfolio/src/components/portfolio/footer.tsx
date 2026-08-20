import { NavLink } from "@/components/ui/nav-link";
import { Button } from "@/components/ui/button";
import { getPageData } from "@/lib/pageData";
import { H2, H3 } from "../ui/H2";
import { SECTIONS, type SectionId } from "./sections-data";
import { FooterSpotlight } from "./footer-spotlight";

const padNo = (n: number) => String(n).padStart(2, "0");

const CONTACT_NO = padNo(SECTIONS.length + 1);
const PRODUCTS_NO = padNo(SECTIONS.length + 2);

type IndexLink = { label: string; target: SectionId };
type IndexGroup = { heading: string; links: IndexLink[] };

type Product = {
  name: string;
  tagline: string;
  href: string;
  status: "live" | "beta";
};

const PRODUCTS: Product[] = [
  {
    name: "Open Notion",
    tagline:
      "Notion-style block editor for React. One JSON model, five output formats.",
    href: "https://open-notion-rouge.vercel.app",
    status: "beta",
  },
  {
    name: "premium-ds",
    tagline:
      "The React component library behind my CMS - fields, tables, overlays, toasts.",
    href: "https://www.npmjs.com/package/premium-ds",
    status: "live",
  },
  {
    name: "Analytics SDK",
    tagline:
      "Cookieless browser tracker plus crawler middleware. One script, no consent banner.",
    href: "https://www.npmjs.com/package/@tabsircg/analytics",
    status: "live",
  },
  {
    name: "Analytics MCP",
    tagline:
      "MCP server that lets an agent instrument a site and query its own traffic.",
    href: "https://www.npmjs.com/package/@tabsircg/analytics-mcp",
    status: "live",
  },
  {
    name: "fb-sdk",
    tagline:
      "Typed Facebook Graph API client. Ask for fields, await exactly that shape.",
    href: "https://www.npmjs.com/package/@tabsircg/fb-sdk",
    status: "live",
  },
];

const SERVICE_INDEX: IndexGroup[] = [
  {
    heading: "Build",
    links: [
      { label: "SaaS & MVP development", target: "services" },
      { label: "Next.js & React development", target: "services" },
      { label: "TypeScript & Node APIs", target: "services" },
      { label: "Figma to code, pixel-faithful", target: "services" },
    ],
  },
  {
    heading: "Fix & scale",
    links: [
      { label: "Web app performance audit", target: "services" },
      { label: "Core Web Vitals repair", target: "services" },
      { label: "Legacy codebase rescue", target: "services" },
      { label: "WCAG 2.2 AA accessibility", target: "services" },
    ],
  },
  {
    heading: "Automate",
    links: [
      { label: "AI automation & LLM workflows", target: "services" },
      { label: "Claude & OpenAI API integration", target: "services" },
      { label: "Stripe billing & webhooks", target: "services" },
      { label: "Meta Graph API pipelines", target: "services" },
    ],
  },
];

const SERVICE_INDEX_NO = new Map(
  SERVICE_INDEX.flatMap((group) => group.links).map((link, i) => [
    link.label,
    padNo(i + 1),
  ]),
);

function dedupe(terms: string[]) {
  const seen = new Set<string>();
  return terms.filter((term) => {
    const key = term.toLowerCase();
    if (!term || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function monogram(name: string) {
  return name
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
}

function ProductMark({ name }: { name: string }) {
  return (
    <span className="ftr-product-mark">
      <span className="ftr-product-monogram">{monogram(name)}</span>
    </span>
  );
}

function ProductCard({ product, no }: { product: Product; no: string }) {
  return (
    <li>
      <a
        href={product.href}
        target="_blank"
        rel="noreferrer noopener"
        className="ftr-product"
      >
        <span aria-hidden="true" className="ftr-product-no">
          {no}
        </span>
        <ProductMark name={product.name} />
        <span className="ftr-product-name">{product.name}</span>
        <span className="ftr-product-tagline">{product.tagline}</span>
        <span className="ftr-product-foot">
          <span className="ftr-product-status" data-status={product.status}>
            {product.status}
          </span>
          <span aria-hidden="true" className="ftr-product-go">
            ↗
          </span>
        </span>
      </a>
    </li>
  );
}

function SocialMark({ icon }: { icon: string }) {
  if (!icon) return null;

  return (
    <span className="ftr-social-mark">
      <img
        src={icon}
        alt=""
        width={128}
        height={128}
        loading="lazy"
        decoding="async"
        className="ftr-social-favicon"
      />
    </span>
  );
}

function IndexColumn({ heading, links }: IndexGroup) {
  return (
    <div className="ftr-index-col">
      <span className="label text-accent">{heading}</span>
      {links.map((link) => (
        <a
          key={link.label}
          href={`#${link.target}`}
          className="ftr-index-link font-mono text-xs leading-normal"
        >
          <span>{link.label}</span>
          <span aria-hidden="true" className="ftr-index-leader" />
          <span className="ftr-index-num">
            {SERVICE_INDEX_NO.get(link.label)}
          </span>
        </a>
      ))}
    </div>
  );
}

export async function Footer() {
  const { contact, studioName, keywords, skills } = await getPageData();
  const { email, social } = contact;

  const bandKeywords = dedupe([
    ...keywords,
    ...SERVICE_INDEX.flatMap((g) => g.links.map((l) => l.label)),
    ...skills
      .filter((g) => g.isActive)
      .flatMap((g) => g.skills.map((s) => s.name)),
  ]);

  return (
    <footer id="contact" className="page-shell mb-0 flex flex-col gap-16 pb-2">
      <div data-reveal className="ftr-rail label text-muted">
        <span>({CONTACT_NO}) - Contact</span>
        <span>Replies within 12 hours, weekdays</span>
      </div>

      <div className="ftr-outro">
        <H2 data-reveal className="em-accent ftr-outro-title">
          <span className="[-webkit-text-stroke:1.5px_var(--color-cream)] text-transparent">
            Got something
          </span>{" "}
          <span className="text-muted">to</span>
          <br />
          <em>build</em> <span className="text-muted">or something</span>
          <br />
          <span className="text-muted">that&apos;s</span> <em>breaking?</em>
        </H2>

        <div data-reveal className="ftr-actions">
          {email && (
            <Button
              variant="cta"
              href={`mailto:${email}`}
              label={email}
              className="px-6! py-3.5! text-meta!"
            />
          )}

          <nav aria-label="Social" className="ftr-social">
            {social.map((s) => (
              <NavLink
                key={s.name}
                href={s.url || undefined}
                rel="me"
                className="ftr-social-chip gap-3!"
              >
                <SocialMark icon={s.icon} />
                <span>{s.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <section
        aria-labelledby="ftr-products-heading"
        data-reveal
        className="ftr-products border-t border-line pt-10"
      >
        <div className="ftr-rail label text-muted">
          <span id="ftr-products-heading">({PRODUCTS_NO}) - Products</span>
          <span>Things I built and shipped for anyone to use</span>
        </div>

        <ul className="ftr-product-grid">
          {PRODUCTS.map((product, i) => (
            <ProductCard
              key={product.name}
              product={product}
              no={padNo(i + 1)}
            />
          ))}
        </ul>
      </section>

      <div data-reveal className="border-t border-line pt-10">
        <H3 variant="editorial" className="max-w-[22ch] em-accent">
          What people usually search <em>before</em> they email me.
        </H3>
      </div>

      <nav aria-label="Service index" data-reveal className="ftr-index">
        {SERVICE_INDEX.map((group) => (
          <IndexColumn key={group.heading} {...group} />
        ))}
      </nav>

      <address className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line py-8 not-italic">
        <span className="font-mono text-nano tracking-widest text-muted-2">
          © 2026 · Tabsir CG · v2.6 · No cookies, no third-parties
        </span>
        {studioName && (
          <span className="font-mono text-nano tracking-widest text-muted-2">
            {studioName}
          </span>
        )}
        <NavLink href="#hero">↑ back to top</NavLink>
      </address>

      <FooterSpotlight keywords={bandKeywords} wordmark="TABSIR" />
    </footer>
  );
}
