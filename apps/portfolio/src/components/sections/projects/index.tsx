import Link from "next/link";
import { DRAFTS } from "@/lib/contact";
import { projectsData } from "@/content/projects";
import { Outbound } from "@/components/ui/outbound";
import { ProjectsIsland } from "./island";
import "./projects.css";

export function Projects() {
  return (
    <section id="projects" className="plate projects" data-active="0">
      <div
        data-ref="root"
        className="projects__root"
        style={{ "--stations": projectsData.length } as React.CSSProperties}
      >
        <div data-ref="sticky" className="projects__sticky">
          <div data-ref="wrap" className="projects__wrap" />

          <div className="projects__vignette" />

          <div
            data-ref="header"
            className="projects__header"
            data-cgd-scroll="work_seen"
            data-cgd-scroll-threshold="0.5"
          >
            <h2 className="projects__title">
              THINGS I&rsquo;VE
              <br />
              SHIPPED.
            </h2>
            <p className="projects__dek body">
              A ten-month client build - shipped end to end, still in
              production.
            </p>
          </div>

          <div data-ref="col" className="projects__col">
            <div data-ref="prog" className="projects__prog" />

            <div data-ref="rail" className="projects__rail">
              {projectsData.map((proj) => (
                <div key={proj.name} className="projects__row">
                  <div
                    data-ref="heads"
                    data-active="false"
                    className="projects__head"
                  >
                    <span className="projects__name">{proj.name}</span>
                    <span className="projects__year">{proj.year}</span>
                  </div>

                  <div data-ref="exps" className="projects__exp">
                    <div className="projects__exp-inner">
                      <div className="projects__exp-content">
                        {proj.media.length > 1 && (
                          <span
                            data-ref="takes"
                            className="projects__takes"
                            aria-hidden="true"
                          >
                            {proj.media.map((m, i) => (
                              <i
                                key={m.label}
                                data-dot
                                data-on={i === 0}
                                className="projects__take-dot"
                              />
                            ))}
                            <span className="projects__take-keys">
                              <kbd>←</kbd>
                              <kbd>→</kbd>
                            </span>
                          </span>
                        )}
                        <p className="projects__description">{proj.dek}</p>
                        <div className="projects__stack">
                          {proj.stack.map((tech) => (
                            <span key={tech} className="projects__stack-pill">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="sr-only">
                          {proj.media.map((m) => m.label).join(" · ")}
                        </div>
                        <div className="projects__actions">
                          <Outbound
                            data-ref="ctas"
                            href={proj.href}
                            className="cta"
                          >
                            {proj.cta}
                          </Outbound>
                          <Link
                            href={proj.caseStudy}
                            className="cta cta--ghost"
                            data-cgd-goal="case_study_opened"
                            data-cgd-goal-project={proj.caseStudy.split("/").pop()}
                          >
                            CASE STUDY
                          </Link>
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

          <div data-ref="outro" className="projects__outro">
            <p className="projects__outro-text">
              YOURS IS THE
              <br />
              NEXT STOP.
            </p>
            <Link
              data-ref="outroCta"
              href={DRAFTS.projectsOutro}
              className="cta projects__outro-cta"
              data-cgd-goal="contact_email"
              data-cgd-goal-source="work"
            >
              START YOURS →
            </Link>
          </div>

          <ProjectsIsland />
        </div>
      </div>
    </section>
  );
}
