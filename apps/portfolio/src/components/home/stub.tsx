import { PERSON_NAME } from "@/lib/identity";
import { Binding } from "./binding";
import { PenMark } from "./pen-mark";
import { SoundSwitch } from "./sound-switch";
import { TurnLink } from "./turn-link";

const ITEMS = [
  { id: "work", label: "Work" },
  { id: "client", label: "Client" },
  { id: "contact", label: "Email" },
];

export function Stub({ path }: { path: string }) {
  const current = path.startsWith("/projects/") ? "work" : "";

  return (
    <header className="home__stub">
      <div className="home__stubPaper" />
      <Binding />
      <nav aria-label="Main">
        <TurnLink
          className="home__face"
          href="/"
          aria-label={`${PERSON_NAME}, back to the start`}
          data-shown={path === "/" ? "false" : "true"}
        >
          <img src="/headshot.webp" alt="" width={34} height={34} />
        </TurnLink>
        <ul>
          {ITEMS.map(({ id, label }) => (
            <li>
              <TurnLink
                href={`/#${id}`}
                data-section={id}
                aria-current={current === id ? "true" : undefined}
                data-drawn={current === id ? "true" : "false"}
              >
                {label}
                <PenMark id={`stub-${id}`} shape="dash" />
              </TurnLink>
            </li>
          ))}
          <li>
            <SoundSwitch />
          </li>
        </ul>
      </nav>
    </header>
  );
}
