import Link from "next/link";
import { DRAFTS } from "@/lib/contact";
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
    <section id="skills" className="plate skills">
      <div className="skills__head">
        <div className="skills__intro">
          <h2 className="skills__title">
            <span>WHAT I</span>{" "}
            <span className="skills__title-ghost">BUILD WITH.</span>
          </h2>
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
            <Link
              className="cta"
              href={DRAFTS.skills}
              data-cgd-goal="contact_email"
              data-cgd-goal-source="skills"
            >
              PUT IT TO WORK →
            </Link>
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
