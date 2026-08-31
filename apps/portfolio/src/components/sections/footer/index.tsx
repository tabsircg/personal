import Link from "next/link";
import { DRAFTS } from "@/lib/contact";
import { products } from "@/content/footer";
import {
  LEGAL_ADDRESS_LINE,
  LEGAL_ENTITY_NAME,
  SOCIAL_URLS,
} from "@/lib/identity";
import { BrandMark } from "@/components/ui/brand-marks";
import { Outbound } from "@/components/ui/outbound";
import { FooterIsland } from "./island";
import "./footer.css";

const SECTION_INDEX = [
  { href: "#hero", label: "Hero" },
  { href: "#projects", label: "Work" },
  { href: "#voice", label: "Clients" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Stack" },
  { href: "#about", label: "About" },
  { href: "#notes", label: "Notes" },
  { href: "#footer", label: "Contact" },
];

export function Footer() {
  return (
    <footer id="footer" className="plate plate--recessed footer" data-mode="0">
      <div className="footer__scene">
        <canvas
          role="img"
          aria-label="A full-width conveyor line carrying product crates through an inspection gate. Grab a crate to throw it, click one to read about it, pull the lever to change line speed."
          className="footer__belt"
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
            <Link
              href={DRAFTS.footer}
              className="cta cta--quiet cta--lg footer__email"
              data-cgd-goal="contact_email"
              data-cgd-goal-source="footer"
            >
              hello@tabsircg.com →
            </Link>
          </div>

          {products.map((product) => (
            <div
              key={product.id}
              data-sky-panel={product.id}
              className="footer__product"
            >
              <div className="footer__product-head">
                <h3 className="display footer__product-name">{product.name}</h3>
                <span
                  className={`footer__tag${product.tag === "LIVE" ? " footer__tag--live" : " footer__tag--beta"}`}
                >
                  {product.tag === "LIVE" ? "● LIVE" : "○ BETA"}
                </span>
              </div>
              <p className="body footer__product-desc">{product.desc}</p>
              <Outbound href={product.url} className="cta footer__visit">
                VISIT ↗
              </Outbound>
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
                <div>Custom SaaS development</div>
                <div>Startup MVP development</div>
                <div>Hire a Next.js developer</div>
                <div>Figma to React components</div>
              </div>
            </div>
            <div className="footer__column">
              <div className="footer__column-head">Fix &amp; scale</div>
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
                <div>AI workflow automation</div>
                <div>OpenAI API integration in Next.js</div>
                <div>Stripe billing &amp; webhooks</div>
                <div>Document &amp; support triage</div>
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
            <Outbound href={SOCIAL_URLS.github} className="tile">
              <span className="tile__icon">
                <BrandMark name="github" />
              </span>
              <span className="tile__text">
                <span className="tile__name">GitHub</span>
                <span className="tile__handle">@tabsir99</span>
              </span>
            </Outbound>
            <Outbound href={SOCIAL_URLS.x} className="tile">
              <span className="tile__icon">
                <BrandMark name="x" />
              </span>
              <span className="tile__text">
                <span className="tile__name">X</span>
                <span className="tile__handle">@not_tabsircg</span>
              </span>
            </Outbound>
            <Outbound href={SOCIAL_URLS.upwork} className="tile">
              <span className="tile__icon">
                <BrandMark name="upwork" />
              </span>
              <span className="tile__text">
                <span className="tile__name">Upwork</span>
                <span className="tile__handle">Hire on contract</span>
              </span>
            </Outbound>
            <Outbound href={SOCIAL_URLS.productHunt} className="tile">
              <span className="tile__icon">
                <BrandMark name="productHunt" />
              </span>
              <span className="tile__text">
                <span className="tile__name">Product Hunt</span>
                <span className="tile__handle">@tabsircg</span>
              </span>
            </Outbound>
            <Outbound href={SOCIAL_URLS.facebook} className="tile">
              <span className="tile__icon">
                <BrandMark name="facebook" />
              </span>
              <span className="tile__text">
                <span className="tile__name">Facebook</span>
                <span className="tile__handle">Profile</span>
              </span>
            </Outbound>
            <Outbound href={SOCIAL_URLS.discord} className="tile">
              <span className="tile__icon">
                <BrandMark name="discord" />
              </span>
              <span className="tile__text">
                <span className="tile__name">Discord</span>
                <span className="tile__handle">tabsircg</span>
              </span>
            </Outbound>
            <Outbound
              href={DRAFTS.whatsapp}
              className="tile tile--accent"
              data-cgd-goal="contact_whatsapp"
              data-cgd-goal-source="footer"
            >
              <span className="tile__icon tile__icon--accent">
                <BrandMark name="whatsapp" />
              </span>
              <span className="tile__text">
                <span className="tile__name">WhatsApp</span>
                <span className="tile__handle tile__handle--accent">
                  Fastest reply
                </span>
              </span>
            </Outbound>
          </div>
        </div>

        <div className="footer__nav">
          <div className="label">THIS PAGE</div>
          <div className="footer__nav-grid">
            {SECTION_INDEX.map((section, i) => (
              <Link key={section.href} href={section.href} className="nav-row">
                <span className="nav-row__index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{section.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="footer__base">
          <div className="footer__legal">
            <span className="footer__entity">{LEGAL_ENTITY_NAME}</span>
            <address className="footer__address">{LEGAL_ADDRESS_LINE}</address>
          </div>

          <div className="footer__base-top">
            <span className="footer__copyright">© 2026 · Tabsir CG · v2.6</span>
            <div className="footer__base-links">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/refund-policy">Refunds</Link>
              <Link href="#hero">↑ Back to top</Link>
            </div>
          </div>
        </div>
      </div>

      <FooterIsland />
    </footer>
  );
}
