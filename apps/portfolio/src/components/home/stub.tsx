"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Binding } from "./binding";
import { SoundSwitch } from "./sound-switch";
import { TurnLink } from "./turn-link";

const READING_LINE = 0.45;

export interface StubItem {
  id: string;
  label: string;
  mark: ReactNode;
}

interface StubProps {
  name: string;
  items: StubItem[];
}

export function Stub({ name, items }: StubProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [section, setSection] = useState("");

  useEffect(() => {
    if (!isHome) return;
    let frame = 0;

    const read = () => {
      const line = window.innerHeight * READING_LINE;
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8;
      const passed = items.filter(({ id }) => {
        const heading = document.getElementById(id);
        return heading && heading.getBoundingClientRect().top < line;
      });
      setSection(
        atEnd ? items[items.length - 1].id : (passed.at(-1)?.id ?? ""),
      );
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome, items]);

  const current = isHome ? section : "work";

  return (
    <header className="home__stub">
      <div className="home__stubPaper" />
      <Binding />
      <nav aria-label="Main">
        <TurnLink
          className="home__face"
          href="/"
          aria-label={`${name}, back to the start`}
          data-shown={current !== ""}
        >
          <img src="/headshot.webp" alt="" width={34} height={34} />
        </TurnLink>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <TurnLink
                href={`/#${item.id}`}
                aria-current={current === item.id ? "true" : undefined}
                data-drawn={current === item.id}
              >
                {item.label}
                {item.mark}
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
