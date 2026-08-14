import { projectsData } from "@/content/projects";
import { ProjectsIsland } from "./island";
import "./projects.css";

const maxMedia = Math.max(...projectsData.map((p) => p.media.length));
const hintCount = Math.min(3, maxMedia - 1);

export function Projects() {
  return (
    <section id="projects" className="plate projects" data-active="0">
      <div data-ref="root" className="projects__root">
        <div data-ref="sticky" className="projects__sticky">
          <div data-ref="wrap" className="projects__wrap" />

          <div className="projects__vignette" />
          <div className="projects__frame" />

          <div data-ref="header" className="projects__header">
            <h2 className="projects__title">
              NO CUTS,
              <br />
              NO DEMOS.
            </h2>
            <p className="projects__dek body">
              Four products in production — built end to end, running today.
            </p>
          </div>

          <div data-ref="col" className="projects__col">
            <div data-ref="prog" className="projects__prog" />

            <div data-ref="mininav" className="projects__mininav">
              {projectsData.map((proj, i) => (
                <div key={proj.name} className="projects__mintick">
                  {String(i + 1).padStart(2, "0")}
                </div>
              ))}
            </div>

            <div data-ref="rail" className="projects__rail">
              {projectsData.map((proj) => (
                <div key={proj.name} className="projects__row">
                  <div
                    data-ref="heads"
                    data-active="false"
                    className="projects__head"
                  >
                    <span className="projects__name">{proj.name}</span>
                    <span className="projects__year">
                      {proj.year.replace(/—/g, "⁠—⁠")}
                    </span>
                  </div>

                  <div data-ref="exps" className="projects__exp">
                    <div className="projects__exp-inner">
                      <div className="projects__exp-content">
                        <div className="projects__kicker">{proj.role}</div>
                        <p className="projects__description">{proj.dek}</p>
                        <div data-ref="stacks" className="projects__stack">
                          {proj.stack.map((tech) => (
                            <span key={tech} className="projects__stack-pill">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="sr-only">
                          <span>{proj.url}</span>
                          <span>{proj.status}</span>
                          <span>
                            {proj.media.map((m) => m.label).join(" · ")}
                          </span>
                        </div>
                        <div className="projects__actions">
                          <a data-ref="ctas" href={proj.href} className="cta">
                            {proj.cta}
                          </a>
                          <a href="#" className="cta cta--ghost">
                            CASE STUDY
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div data-ref="sceneStats" className="projects__stats">
            {projectsData.map((proj, i) => (
              <div key={proj.name} data-stats-panel={i}>
                {proj.metrics.map((m) => (
                  <div key={m.l} className="projects__stat">
                    <span className="projects__stat-value">{m.v}</span>
                    <span className="projects__stat-label">{m.l}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {Array.from({ length: hintCount }).map((_, i) => (
            <div key={i} data-ref="hints" className="projects__hints">
              <span className="projects__hints-text">
                <span className="projects__hints-fine">Click me</span>
                <span className="projects__hints-coarse">Tap me</span>
              </span>
              <svg
                data-ref="arrows"
                width="26"
                height="23"
                viewBox="0 0 30 26"
                fill="none"
                className="projects__arrow"
              >
                <path
                  d="M27 3 C 24 14, 17 20, 6 22"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  d="M11.5 17.5 L 6 22 L 12.5 23.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ))}

          <div data-ref="outro" className="projects__outro">
            <p className="projects__outro-text">
              YOURS IS THE
              <br />
              NEXT STOP.
            </p>
            <a
              data-ref="outroCta"
              href="mailto:hello@tabsircg.com"
              className="cta projects__outro-cta"
            >
              START YOURS →
            </a>
          </div>

          <ProjectsIsland />
        </div>
      </div>
    </section>
  );
}
