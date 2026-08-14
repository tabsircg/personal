import { products } from "@/content/footer";
import { FooterIsland } from "./island";
import "./footer.css";

type FooterProps = {
  showKeywords?: boolean;
};

const SECTION_INDEX = [
  { href: "#hero", label: "Hero" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#voice", label: "Voice" },
  { href: "#notes", label: "Notes" },
  { href: "#footer", label: "Contact" },
];

export function Footer({ showKeywords = true }: FooterProps) {
  return (
    <footer id="footer" className="plate plate--recessed footer" data-mode="0">
      <div className="footer__scene">
        <canvas
          role="img"
          aria-label="A full-width conveyor line carrying five product crates through an inspection gate. Grab a crate to throw it, click one to read about it, pull the lever to change line speed."
          style={{
            display: "block",
            width: "100%",
            height: "clamp(600px, 42cqw, 800px)",
            touchAction: "none",
          }}
        />

        <div className="footer__sky">
          <div data-sky-panel="0" className="footer__selling">
            <h2 className="display footer__title">
              <span className="footer__line1">Got something to build</span>
              <span className="footer__line2">
                or something that's breaking
                <span className="footer__accent">?</span>
              </span>
            </h2>
            <a
              href="mailto:hello@tabsircg.com"
              className="cta cta--quiet cta--lg footer__email"
            >
              hello@tabsircg.com →
            </a>
          </div>

          {products.map((product) => (
            <div
              key={product.id}
              data-sky-panel={product.id}
              className="footer__product"
            >
              <div className="footer__product-head">
                <h3 className="display footer__product-name">
                  {product.name}
                </h3>
                <span
                  className={`footer__tag${product.tag === "LIVE" ? " footer__tag--live" : " footer__tag--beta"}`}
                >
                  {product.tag === "LIVE" ? "● LIVE" : "○ BETA"}
                </span>
              </div>
              <p className="body footer__product-desc">{product.desc}</p>
              <a href={product.url} className="cta footer__visit">
                VISIT ↗
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="footer__body">
        <div className="footer__search">
          <p className="body footer__search-intro">
            What people usually search before they email me.
          </p>
          <div className="footer__columns">
            <div className="footer__column">
              <div className="footer__column-head">Build</div>
              <div className="footer__items">
                <div>SaaS & MVP development</div>
                <div>Next.js & React development</div>
                <div>TypeScript & Node APIs</div>
                <div>Figma to code, pixel-faithful</div>
              </div>
            </div>
            <div className="footer__column">
              <div className="footer__column-head">Fix & scale</div>
              <div className="footer__items">
                <div>Web app performance audit</div>
                <div>Core Web Vitals repair</div>
                <div>Legacy codebase rescue</div>
                <div>WCAG 2.2 AA accessibility</div>
              </div>
            </div>
            <div className="footer__column">
              <div className="footer__column-head">Automate</div>
              <div className="footer__items">
                <div>AI automation & LLM workflows</div>
                <div>Claude & OpenAI API integration</div>
                <div>Stripe billing & webhooks</div>
                <div>Meta Graph API pipelines</div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__socials">
          <div className="footer__socials-head">
            <span className="label">ELSEWHERE</span>
            <span className="label footer__location">DHAKA · UTC+6</span>
          </div>
          <div className="footer__tiles">
            <a href="https://github.com/tabsircg" className="tile">
              <span className="tile__icon">GH</span>
              <span className="tile__text">
                <span className="tile__name">GitHub</span>
                <span className="tile__handle">@tabsircg</span>
              </span>
            </a>
            <a href="https://x.com/tabsircg" className="tile">
              <span className="tile__icon">X</span>
              <span className="tile__text">
                <span className="tile__name">X</span>
                <span className="tile__handle">@tabsircg</span>
              </span>
            </a>
            <a href="https://upwork.com" className="tile">
              <span className="tile__icon">UP</span>
              <span className="tile__text">
                <span className="tile__name">Upwork</span>
                <span className="tile__handle">Hire on contract</span>
              </span>
            </a>
            <a href="https://producthunt.com" className="tile">
              <span className="tile__icon">PH</span>
              <span className="tile__text">
                <span className="tile__name">Product Hunt</span>
                <span className="tile__handle">Launches</span>
              </span>
            </a>
            <a href="https://facebook.com/tabsircg" className="tile">
              <span className="tile__icon">FB</span>
              <span className="tile__text">
                <span className="tile__name">Facebook</span>
                <span className="tile__handle">/tabsircg</span>
              </span>
            </a>
            <a href="https://discord.com/users/tabsircg" className="tile">
              <span className="tile__icon">DC</span>
              <span className="tile__text">
                <span className="tile__name">Discord</span>
                <span className="tile__handle">tabsircg</span>
              </span>
            </a>
            <a href="https://wa.me" className="tile tile--accent">
              <span className="tile__icon tile__icon--accent">WA</span>
              <span className="tile__text">
                <span className="tile__name">WhatsApp</span>
                <span className="tile__handle tile__handle--accent">
                  Fastest reply
                </span>
              </span>
            </a>
          </div>
        </div>

        <div className="footer__nav">
          <div className="label">THIS PAGE</div>
          <div className="footer__nav-grid">
            {SECTION_INDEX.map((section, i) => (
              <a key={section.href} href={section.href} className="nav-row">
                <span className="nav-row__index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{section.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer__base">
          <div className="footer__base-top">
            <span className="footer__copyright">
              © 2026 · Tabsir CG · v2.6 · No cookies, no third-parties · TabsirCG
              Web & AI Solutions LLC
            </span>
            <div className="footer__base-links">
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
              <a href="#hero">↑ Back to top</a>
            </div>
          </div>
          {showKeywords && (
            <p className="footer__keywords sr-only">
              full-stack developer · react developer · next.js developer · node.js
              developer · freelance web developer · saas developer · api
              integration · remote developer · SaaS & MVP development · Next.js &
              React development · TypeScript & Node APIs · Figma to code,
              pixel-faithful · Web app performance audit · Core Web Vitals repair
              · Legacy codebase rescue · WCAG 2.2 AA accessibility · AI automation
              & LLM workflows · Claude & OpenAI API integration · Stripe billing &
              webhooks · Meta Graph API pipelines · React · Next.js · TypeScript ·
              Tailwind · Node / Express · REST API design · Auth (JWT / sessions)
              · Zod · PostgreSQL · MongoDB · Redis · AWS / Docker · Stripe ·
              OpenAI / LLM · Claude Agent SDK · Facebook Graph API
            </p>
          )}
        </div>
      </div>

      <FooterIsland />
    </footer>
  );
}
