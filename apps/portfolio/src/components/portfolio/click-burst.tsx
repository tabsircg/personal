"use client";

import { useEffect, useRef } from "react";

const PIXEL = 2;
const SPARK_MIN = 8;
const SPARK_MAX = 11;
const STAGGER_MS = 63;
const LIFE_MIN_MS = 294;
const LIFE_MAX_MS = 448;
const TRAVEL_MIN = 24;
const TRAVEL_MAX = 58;
const START_RADIUS = 5;
const CORE_LIFE_MS = 133;
const CORE_ARM = 4;

const SUNSET_RAMP = [
  [255, 244, 188],
  [255, 218, 54],
  [255, 157, 60],
  [247, 94, 117],
  [196, 29, 156],
];

const armAt = (maxArm: number, t: number) => {
  if (t < 0.45) return maxArm;
  if (t < 0.72) return Math.max(1, maxArm - 1);
  if (t < 0.9) return 1;
  return 0;
};

const alphaAt = (t: number) => (t < 0.62 ? 1 : t < 0.82 ? 0.72 : 0.4);

const tintAt = (tint: number, t: number) =>
  SUNSET_RAMP[
    Math.min(
      SUNSET_RAMP.length - 1,
      tint + (t > 0.3 ? 1 : 0) + (t > 0.66 ? 1 : 0),
    )
  ];

const easeOut = (t: number) => 1 - (1 - t) ** 3;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

type Spark = {
  ox: number;
  oy: number;
  dx: number;
  dy: number;
  travel: number;
  start: number;
  life: number;
  maxArm: number;
  tint: number;
};

export function ClickBurst() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const sparks: Spark[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = devicePixelRatio || 1;
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };
    resize();

    const pixel = (x: number, y: number) => {
      ctx.fillRect(
        Math.round(x / PIXEL) * PIXEL,
        Math.round(y / PIXEL) * PIXEL,
        PIXEL,
        PIXEL,
      );
    };

    const star = (cx: number, cy: number, arm: number) => {
      pixel(cx, cy);
      for (let i = 1; i <= arm; i++) {
        pixel(cx - i * PIXEL, cy);
        pixel(cx + i * PIXEL, cy);
        pixel(cx, cy - i * PIXEL);
        pixel(cx, cy + i * PIXEL);
      }
      for (let i = 1; i <= arm - 2; i++) {
        pixel(cx - i * PIXEL, cy - i * PIXEL);
        pixel(cx + i * PIXEL, cy - i * PIXEL);
        pixel(cx - i * PIXEL, cy + i * PIXEL);
        pixel(cx + i * PIXEL, cy + i * PIXEL);
      }
    };

    const frame = () => {
      raf = 0;
      const now = performance.now();
      ctx.clearRect(0, 0, innerWidth, innerHeight);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const elapsed = now - s.start;
        if (elapsed > s.life) {
          sparks.splice(i, 1);
          continue;
        }
        if (elapsed < 0) continue;

        const t = elapsed / s.life;
        const distance = START_RADIUS + s.travel * easeOut(t);
        const colour = tintAt(s.tint, t);
        ctx.fillStyle = `rgba(${colour[0]},${colour[1]},${colour[2]},${alphaAt(t)})`;
        star(
          s.ox + s.dx * distance,
          s.oy + s.dy * distance,
          armAt(s.maxArm, t),
        );
      }

      if (sparks.length) raf = requestAnimationFrame(frame);
    };

    const onClick = (e: MouseEvent) => {
      if (e.detail === 0) return;

      const now = performance.now();
      const count =
        SPARK_MIN + Math.floor(Math.random() * (SPARK_MAX - SPARK_MIN + 1));
      const baseAngle = Math.random() * Math.PI * 2;

      sparks.push({
        ox: e.clientX,
        oy: e.clientY,
        dx: 0,
        dy: 0,
        travel: 0,
        start: now,
        life: CORE_LIFE_MS,
        maxArm: CORE_ARM,
        tint: 0,
      });

      for (let i = 0; i < count; i++) {
        const angle = baseAngle + (i / count) * Math.PI * 2 + rand(-0.28, 0.28);
        sparks.push({
          ox: e.clientX,
          oy: e.clientY,
          dx: Math.cos(angle),
          dy: Math.sin(angle),
          travel: rand(TRAVEL_MIN, TRAVEL_MAX),
          start: now + Math.random() * STAGGER_MS,
          life: rand(LIFE_MIN_MS, LIFE_MAX_MS),
          maxArm: 1 + Math.floor(Math.random() * 3),
          tint: Math.random() < 0.55 ? 0 : 1,
        });
      }

      if (!raf) raf = requestAnimationFrame(frame);
    };

    addEventListener("click", onClick, { passive: true, capture: true });
    addEventListener("resize", resize);

    return () => {
      removeEventListener("click", onClick, { capture: true });
      removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-150"
    />
  );
}
