"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ProjectClip as Clip } from "@/content/home";

const VISIBLE_SHARE = 0.4;

export function ProjectClip({ clip }: { clip: Clip }) {
  const video = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;

    pausedByVisitor.current = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) player.pause();
        else if (!pausedByVisitor.current) player.play().catch(() => {});
      },
      { threshold: VISIBLE_SHARE },
    );

    observer.observe(player);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const player = video.current;
    if (!player) return;
    pausedByVisitor.current = !player.paused;
    if (player.paused) player.play().catch(() => {});
    else player.pause();
  };

  return (
    <div
      className="home__clip"
      style={{ "--ratio": clip.height / clip.width } as CSSProperties}
    >
      <video
        ref={video}
        src={clip.src}
        poster={clip.poster}
        width={clip.width}
        height={clip.height}
        aria-label={clip.label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle}>
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
