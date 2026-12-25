import { Outbound } from "@/components/home/outbound";
import { PenMark } from "./pen-mark";
import { TurnLink } from "./turn-link";

interface ProjectActionsProps {
  slug: string;
  name: string;
  source?: string;
  hasStudyLink?: boolean;
}

export function ProjectActions({
  slug,
  name,
  source,
  hasStudyLink = true,
}: ProjectActionsProps) {
  return (
    <div className="home__actions">
      {hasStudyLink ? (
        <TurnLink
          href={`/projects/${slug}`}
          aria-label={`Read the ${name} case study`}
          data-cgd-goal="case_study_opened"
          data-cgd-goal-project={slug}
        >
          Read case study
          <PenMark id={`${slug}-study`} shape="box" />
        </TurnLink>
      ) : null}
      {source ? (
        <Outbound
          href={source}
          aria-label={`See the ${name} source code`}
          data-cgd-goal="source_opened"
          data-cgd-goal-project={slug}
        >
          See source code
          <PenMark id={`${slug}-source`} shape="box" />
        </Outbound>
      ) : null}
    </div>
  );
}
