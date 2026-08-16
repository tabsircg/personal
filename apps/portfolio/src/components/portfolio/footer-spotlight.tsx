"use client";

import { useCallback, useEffect, useRef } from "react";

const MASK_RADIUS = 200;
const GLOW_RADIUS = 300;

export function FooterSpotlight({
  keywords,
  wordmark,
}: {
  keywords: string[];
  wordmark: string;
}) {
  const bandRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  const paint = useCallback((clientX: number, clientY: number) => {
    const band = bandRef.current;
    const fill = fillRef.current;
    if (!band || !fill) return;

    const bandBox = band.getBoundingClientRect();
    const fillBox = fill.getBoundingClientRect();

    band.style.setProperty(
      "--spot-mask",
      `radial-gradient(circle ${MASK_RADIUS}px at ${clientX - fillBox.left}px ${clientY - fillBox.top}px, #000 0 38%, rgb(0 0 0 / 0.4) 66%, transparent 85%)`,
    );
    band.style.setProperty(
      "--spot-glow",
      `radial-gradient(circle ${GLOW_RADIUS}px at ${clientX - bandBox.left}px ${clientY - bandBox.top}px, color-mix(in oklab, var(--color-accent) 22%, transparent), transparent 70%)`,
    );
    band.dataset.lit = "on";
  }, []);

  const handleMove = useCallback(
    ({ clientX, clientY }: React.PointerEvent<HTMLDivElement>) => {
      if (frame.current !== null) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        paint(clientX, clientY);
      });
    },
    [paint],
  );

  const handleLeave = useCallback(() => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
    const band = bandRef.current;
    if (band) band.dataset.lit = "off";
  }, []);

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  return (
    <div
      ref={bandRef}
      data-lit="off"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      className="ftr-band"
    >
      <p className="ftr-band-keywords">{keywords.join(" · ")}</p>

      <div className="ftr-wordmark">
        <div aria-hidden="true" className="ftr-wordmark-base">
          {wordmark}
        </div>
        <div ref={fillRef} aria-hidden="true" className="ftr-wordmark-fill">
          {wordmark}
        </div>
      </div>

      <div aria-hidden="true" className="ftr-glow" />
    </div>
  );
}
