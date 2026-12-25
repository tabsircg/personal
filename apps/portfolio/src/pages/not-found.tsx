import { Letters } from "@/components/home/letters";
import { Notebook } from "@/components/home/notebook";
import { PenMark } from "@/components/home/pen-mark";
import { TurnLink } from "@/components/home/turn-link";
import type { Page } from "@/document";
import { BRAND_NAME } from "@/lib/identity";

const HEADING = "Blank page";

export const notFoundPage: Page = {
  path: "/404",
  bundle: "notebook",
  title: `Page not found - ${BRAND_NAME}`,
  description: "There is nothing at this address.",
  isHidden: true,
  body: (
    <Notebook path="/404">
      <header className="home__intro">
        <h1>
          <span className="home__spoken">{HEADING}</span>
          <span className="home__line" aria-hidden="true">
            <Letters text={HEADING} />
            <PenMark id="blank-title" shape="underline" />
          </span>
        </h1>
        <p>There is nothing at this address.</p>
        <p>
          <TurnLink href="/">Back to the start</TurnLink>
        </p>
      </header>
    </Notebook>
  ),
};
