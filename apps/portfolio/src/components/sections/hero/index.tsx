import { HeroIsland } from "./island";
import "./hero.css";

export function Hero() {
  return (
    <section id="hero" className="plate artboard hero">
      <div className="artboard__stage hero__stage">
        <div className="hero__accents" />

        <canvas
          width="1920"
          height="1080"
          data-ref="field2Canvas"
          className="hero__canvas"
          role="img"
          aria-label="An interactive particle field spelling TABSIR. Move your cursor through it to scatter the particles."
        />

        <div className="hero__vignette" />

        <div data-ref="f2xLine" className="hero__xline" />
        <div data-ref="f2yLine" className="hero__yline" />

        <div data-ref="f2Readout" className="hero__readout">
          X 0000 · Y 0000
        </div>

        <div className="hero__frame-edge" />

        <div className="hero__badge hero__badge--tl label">
          TABSIR — FULL-STACK DEVELOPER
        </div>

        <div className="hero__badge hero__badge--tr label">
          <span className="hero__pulse" />
          OPEN FOR WORK — Q3 2026
        </div>

        <div className="hero__instruction label">
          ( INTERACTIVE — RUN YOUR CURSOR THROUGH THE FIELD )
        </div>

        <div className="hero__main">
          <h1 className="hero__headline body">
            AI writes demos.{" "}
            <span className="hero__accent">Engineers ship products.</span>
          </h1>
          <p className="hero__subheading body">
            Full-stack developer — for people whose prototypes keep dying on the
            way to production.
          </p>
        </div>

        <div className="hero__actions">
          <a className="cta" href="/work">
            [ SEE SHIPPED WORK → ]
          </a>
          <a className="cta cta--quiet" href="mailto:hello@tabsircg.com">
            HELLO@TABSIRCG.COM
          </a>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">2Y</span>
            <span className="hero__stat-label label">
              SHIPPING TO PRODUCTION
            </span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">100+</span>
            <span className="hero__stat-label label">
              USERS ON WORK I BUILT
            </span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">1</span>
            <span className="hero__stat-label label">SAAS — BUILT SOLO</span>
          </div>
        </div>

        <HeroIsland />
      </div>
    </section>
  );
}
