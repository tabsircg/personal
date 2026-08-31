import Link from "next/link";
import { DRAFTS } from "@/lib/contact";
import { HeroIsland } from "./island";
import "./hero.css";

export function Hero() {
  return (
    <section id="hero" className="plate hero">
      <div className="hero__field">
        <div className="hero__accents" />

        <canvas
          width="1920"
          height="1080"
          data-ref="field2Canvas"
          className="hero__canvas"
          role="img"
          aria-label="An interactive particle field spelling TABSIR. Move your cursor or finger through it to scatter the particles."
        />

        <div className="hero__vignette" />
      </div>

      <div className="hero__center">
        <div data-ref="mark" className="hero__mark">
          <span aria-hidden="true" className="hero__ghost">
            TABSIR
          </span>
        </div>

        <div className="hero__lede">
          <h1 className="hero__headline">
            AI writes demos.{" "}
            <span className="hero__accent">Engineers ship products.</span>
          </h1>

          <p className="hero__subheading">
            Freelance Next.js developer - SaaS builds, MVPs and AI automation.
            For founders whose prototype keeps dying on the way to production.
          </p>

          <div className="hero__actions">
            <Link
              className="cta"
              href="#projects"
              data-cgd-goal="hero_work_cta"
            >
              [ SEE SHIPPED WORK → ]
            </Link>
            <Link
              className="cta cta--quiet"
              href={DRAFTS.hero}
              data-cgd-goal="contact_email"
              data-cgd-goal-source="hero"
            >
              HELLO@TABSIRCG.COM
            </Link>
          </div>
        </div>
      </div>

      <div className="hero__stats">
        <div className="hero__stat">
          <span className="hero__stat-value">2Y</span>
          <span className="hero__stat-label label">SHIPPING TO PRODUCTION</span>
        </div>
        <div className="hero__stat">
          <span className="hero__stat-value">100+</span>
          <span className="hero__stat-label label">USERS ON WORK I BUILT</span>
        </div>
        <div className="hero__stat">
          <span className="hero__stat-value">1</span>
          <span className="hero__stat-label label">SAAS - BUILT SOLO</span>
        </div>
      </div>

      <HeroIsland />
    </section>
  );
}
