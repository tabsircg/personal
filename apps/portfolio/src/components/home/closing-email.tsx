"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/identity";
import { Letters } from "./letters";

const THIN_WEIGHT = 200;
const FULL_WEIGHT = 900;
const SWEEP_WIDTH = 0.5;
const FINISH_AT = 0.96;
const COPIED_FOR_MS = 1600;

const copyWithSelection = (text: string) => {
  const field = document.createElement("textarea");
  field.value = text;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();
  const copied = document.execCommand("copy");
  field.remove();
  return copied;
};

const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyWithSelection(text);
  }
};

export function ClosingEmail() {
  const button = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const line = button.current;
    if (!line || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = Array.from(
      line.querySelectorAll<HTMLElement>(".home__address .home__letter > span"),
    );
    let frame = 0;

    const weigh = () => {
      const box = line.getBoundingClientRect();
      const travel =
        document.documentElement.scrollHeight - (box.top + window.scrollY);
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight - box.top) / (travel * FINISH_AT)),
      );

      letters.forEach((letter, index) => {
        const start = (index / (letters.length - 1)) * (1 - SWEEP_WIDTH);
        const share = Math.min(
          1,
          Math.max(0, (progress - start) / SWEEP_WIDTH),
        );
        letter.style.fontWeight = String(
          Math.round(THIN_WEIGHT + (FULL_WEIGHT - THIN_WEIGHT) * share),
        );
      });
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(weigh);
    };

    weigh();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_FOR_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    if (await copyText(CONTACT_EMAIL)) setCopied(true);
    else window.location.href = `mailto:${CONTACT_EMAIL}`;
  };

  return (
    <div className="home__email">
      <button
        ref={button}
        type="button"
        aria-label={`Copy ${CONTACT_EMAIL}`}
        data-copied={copied}
        data-cgd-goal="contact_email"
        data-cgd-goal-source="footer_copy"
        onClick={handleCopy}
      >
        <span className="home__address" aria-hidden="true">
          <Letters text={CONTACT_EMAIL} />
        </span>
        {copied ? (
          <span className="home__copied" aria-hidden="true">
            <Letters text="Copied" />
          </span>
        ) : null}
      </button>
      <span className="home__spoken" role="status">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
