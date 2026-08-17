"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { HeartButton } from "./HeartButton";

const MAX = 50;
const DEBOUNCE_MS = 600;

function ensureDeviceId() {
  if (/(?:^|;\s*)felt-id=/.test(document.cookie)) return;
  document.cookie = `felt-id=${crypto.randomUUID()}; path=/; max-age=31536000; samesite=lax`;
}

type Felt = { score: number; mine: number };

export default function FeltMeter({ slug }: { slug: string }) {
  const [felt, setFelt] = useState<Felt | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useLayoutEffect(() => {
    ensureDeviceId();
    fetch(`/api/score?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? (r.json() as Promise<Felt>) : null))
      .then((d) => setFelt(d))
      .catch(() => {});
  }, [slug]);

  const loading = felt === null;
  const score = felt?.score ?? 0;
  const mine = felt?.mine ?? 0;
  const maxed = mine >= MAX;

  const tap = () => {
    if (loading || maxed) return;
    const next = { score: score + 1, mine: mine + 1 };
    setFelt(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      fetch("/api/score", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug, count: next.mine }),
      });
    }, DEBOUNCE_MS);
  };

  return (
    <div className="felt">
      <HeartButton
        fill={mine / MAX}
        size={84}
        onTap={tap}
        ariaLabel={maxed ? "Felt maxed out" : "Tap to add warmth"}
      />
      <div className="felt__readout" aria-live="polite">
        <span className="felt__score">
          felt by <b>{loading ? "—" : score}</b>
        </span>
        <span className="felt__mine">
          [{loading ? "—" : mine}/{MAX}]
        </span>
      </div>
    </div>
  );
}
