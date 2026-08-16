import { skills } from "@/content/skills";
import { SkillsIsland } from "./island";
import "./skills.css";

const TIER_CLASS: Record<string, string> = {
  "DAILY DRIVER": "crate--daily",
  "REGULAR ROTATION": "crate--regular",
  "WHEN THE JOB ASKS": "crate--light",
};

export function Skills() {
  return (
    <section id="skills" className="plate plate--recessed skills">
      <div className="skills__head">
        <div className="skills__intro">
          <h2 className="skills__title">
            <span>CARRIED,</span>{" "}
            <span className="skills__title-ghost">NOT LISTED.</span>
          </h2>
          <p className="skills__dek body">
            Every tool is sized by how often I actually reach for it — the heavy
            ones earn their keep daily. Nothing here is décor: grab a crate,
            throw it, read its weight.
          </p>
        </div>

        <div className="skills__controls">
          <div className="skills__legend label">
            <span>
              <span className="skills__swatch skills__swatch--daily" />
              DAILY
            </span>
            <span>
              <span className="skills__swatch skills__swatch--regular" />
              REGULAR
            </span>
            <span>
              <span className="skills__swatch skills__swatch--light" />
              OCCASIONAL
            </span>
          </div>

          <div className="skills__actions">
            <button className="cta cta--ghost" data-action="reshuffle">
              DROP AGAIN ↺
            </button>
            <a className="cta" href="mailto:hello@tabsircg.com">
              PUT IT TO WORK →
            </a>
          </div>
        </div>
      </div>

      <div className="skills__stage" data-ref="stage">
        <div className="skills__yard" data-ref="yard">
          {skills.map((skill) => (
            <div
              key={skill.name}
              data-crate
              className={`crate ${TIER_CLASS[skill.tierLabel]}`}
            >
              <span>{skill.name}</span>
              <span className="sr-only">{skill.note}</span>
            </div>
          ))}

          <div className="skills__floor" />
        </div>
      </div>

      <SkillsIsland />
    </section>
  );
}
