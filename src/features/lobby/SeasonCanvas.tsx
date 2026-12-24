import { useEffect, useRef } from "react";
import type { SeasonId, WeatherCondition } from "../../packs/types";

interface Props {
  enabled: boolean;
  paused?: boolean;
  particleRgb: string;
  weather: WeatherCondition;
  season: SeasonId;
}

interface Drop {
  x: number;
  y: number;
  r: number;
  len: number;
  vy: number;
  vx: number;
  a: number;
  rot: number;
  vrot: number;
}

export function SeasonCanvas({ enabled, paused = false, particleRgb, weather, season }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 394;
    let height = 844;

    const syncSize = () => {
      const parent = canvas.parentElement;
      width = Math.max(320, Math.round(parent?.clientWidth ?? 394));
      height = Math.max(560, Math.round(parent?.clientHeight ?? 844));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();

    if (!enabled || prefersReduced) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    const isRain = weather === "rain" || weather === "storm";
    const isSnow = weather === "snow";
    const isPetal = !isRain && !isSnow && season === "spring";
    const count = weather === "storm" ? 34 : isRain ? 24 : 20;

    const drops: Drop[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: isSnow ? 1.4 + Math.random() * 2.2 : isPetal ? 3.5 + Math.random() * 2.5 : 1.1 + Math.random() * 1.9,
      len: isRain ? 12 + Math.random() * 12 : 0,
      vy: isRain ? 6.2 + Math.random() * 3.4 : isSnow ? 0.5 + Math.random() * 0.55 : 0.28 + Math.random() * 0.42,
      vx: isRain ? -1.4 : -0.18 + Math.random() * 0.36,
      a: isRain ? 0.24 + Math.random() * 0.22 : 0.16 + Math.random() * 0.32,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.03
    }));

    let flashFrames = 0;
    let frameCount = 0;
    let rafId = 0;

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (paused || document.hidden) {
        rafId = 0;
        return;
      }
      frameCount += 1;
      ctx.clearRect(0, 0, width, height);

      if (weather === "storm") {
        if (flashFrames > 0) {
          ctx.fillStyle = `rgba(220, 232, 248, ${(flashFrames / 12) * 0.16})`;
          ctx.fillRect(0, 0, width, height);
          flashFrames -= 1;
        } else if (frameCount % 340 === 0) {
          flashFrames = 10;
        }
      }

      for (const d of drops) {
        d.y += d.vy;
        d.x += d.vx + (isRain ? 0 : Math.sin(d.y * 0.014) * 0.18);
        d.rot += d.vrot;

        if (d.y > height + 16) {
          d.y = -16;
          d.x = Math.random() * (width + 40);
        }
        if (d.x < -18) d.x = width + 18;
        if (d.x > width + 18) d.x = -18;

        if (isRain) {
          ctx.strokeStyle = `rgba(196, 218, 238, ${d.a})`;
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + d.vx * 1.4, d.y + d.len);
          ctx.stroke();
        } else if (isPetal) {
          ctx.save();
          ctx.translate(d.x, d.y);
          ctx.rotate(d.rot);
          ctx.fillStyle = `rgba(${particleRgb}, ${d.a})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, d.r, d.r * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${particleRgb}, ${d.a})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!paused && !document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", syncSize);
    document.addEventListener("visibilitychange", onVisibility);
    startLoop();

    return () => {
      stopLoop();
      ro?.disconnect();
      window.removeEventListener("resize", syncSize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled, paused, particleRgb, weather, season]);

  return <canvas ref={canvasRef} className="season-canvas" aria-hidden="true" />;
}
