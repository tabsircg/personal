import type { Child } from "hono/jsx";
import { Letters } from "./letters";

const GREETING = "I'm";
const NAME = "Tabsir,";
const ROLE = "a full-stack developer.";

interface IntroTitleProps {
  underline: Child;
}

export function IntroTitle({ underline }: IntroTitleProps) {
  return (
    <h1 data-weighs>
      <span className="home__spoken">{`${GREETING} ${NAME} ${ROLE}`}</span>
      <span className="home__line" aria-hidden="true">
        <Letters text={GREETING} />
        <img
          className="home__photo"
          src="/headshot.webp"
          alt=""
          width={72}
          height={72}
        />
        <Letters text={NAME} startIndex={GREETING.length + 1} />
      </span>
      <span className="home__line" aria-hidden="true">
        <Letters text={ROLE} startIndex={GREETING.length + NAME.length + 1} />
        {underline}
      </span>
    </h1>
  );
}
