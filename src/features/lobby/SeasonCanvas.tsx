import { useEffect, useRef } from "react";
import type { FestiveMotif } from "../../data/festivals";
import type { SeasonId, WeatherCondition } from "../../packs/types";

interface Props {
  enabled: boolean;
  paused?: boolean;
  particleRgb: string;
  weather: WeatherCondition;
  season: SeasonId;
  festive?: FestiveMotif | null;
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

interface Festoon {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  phase: number;
  rot: number;
  vrot: number;
}

const FESTOON_COUNT: Record<FestiveMotif, number> = {
  snow: 26,
  lantern: 9,
  spark: 24,
  petal: 24,
  star: 26,
  ember: 22
};

const FESTIVE_GOLD = "250, 220, 148";
const FESTIVE_VERMILION = "206, 72, 62";
const FESTIVE_FROST = "244, 247, 252";
const FESTIVE_BLOSSOM = "247, 196, 208";
const FESTIVE_EMBER = "244, 156, 78";

function makeFestoon(motif: FestiveMotif, width: number, height: number): Festoon {
  const rises = motif === "lantern" || motif === "ember";
  const drift = motif === "star" ? 0 : 1;
  return {
    x: Math.random() * width,
    y: motif === "star" ? Math.random() * height * 0.55 : Math.random() * height,
    size:
      motif === "lantern"
        ? 7 + Math.random() * 4
        : motif === "snow"
          ? 3 + Math.random() * 3
          : motif === "petal"
            ? 3.5 + Math.random() * 2.5
            : motif === "ember"
              ? 1.2 + Math.random() * 1.6
              : 2.4 + Math.random() * 2.6,
    vy: drift * (rises ? -(0.22 + Math.random() * 0.3) : 0.3 + Math.random() * 0.4),
    vx: drift * (-0.14 + Math.random() * 0.28),
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI,
    vrot: (Math.random() - 0.5) * 0.02
  };
}

function drawFourPointStar(ctx: CanvasRenderingContext2D, size: number): void {
  const waist = size * 0.28;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(waist, -waist, size, 0);
  ctx.quadraticCurveTo(waist, waist, 0, size);
  ctx.quadraticCurveTo(-waist, waist, -size, 0);
  ctx.quadraticCurveTo(-waist, -waist, 0, -size);
  ctx.fill();
}

function drawFestoon(ctx: CanvasRenderingContext2D, motif: FestiveMotif, f: Festoon): void {
  const twinkle = 0.5 + 0.5 * Math.sin(f.phase);
  ctx.save();
  ctx.translate(f.x, f.y);

  if (motif === "snow") {
    ctx.rotate(f.rot);
    ctx.strokeStyle = `rgba(${FESTIVE_FROST}, ${0.42 + twinkle * 0.3})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let arm = 0; arm < 3; arm++) {
      const angle = (arm * Math.PI) / 3;
      ctx.moveTo(-Math.cos(angle) * f.size, -Math.sin(angle) * f.size);
      ctx.lineTo(Math.cos(angle) * f.size, Math.sin(angle) * f.size);
    }
    ctx.stroke();
  } else if (motif === "lantern") {
    ctx.rotate(Math.sin(f.phase) * 0.08);
    const w = f.size;
    const h = f.size * 1.35;
    ctx.fillStyle = `rgba(${FESTIVE_VERMILION}, 0.82)`;
    ctx.beginPath();
    ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(${FESTIVE_GOLD}, ${0.55 + twinkle * 0.3})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.2, h * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(${FESTIVE_GOLD}, 0.86)`;
    ctx.fillRect(-w * 0.28, -h / 2 - 1.5, w * 0.56, 1.5);
    ctx.fillRect(-w * 0.28, h / 2, w * 0.56, 1.5);
    ctx.fillRect(-0.5, h / 2 + 1.5, 1, h * 0.4);
  } else if (motif === "petal") {
    ctx.rotate(f.rot);
    ctx.fillStyle = `rgba(${FESTIVE_BLOSSOM}, ${0.4 + twinkle * 0.24})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, f.size, f.size * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === "ember") {
    ctx.fillStyle = `rgba(${FESTIVE_EMBER}, ${0.3 + twinkle * 0.5})`;
    ctx.beginPath();
    ctx.arc(0, 0, f.size, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.rotate(motif === "spark" ? f.rot : 0);
    ctx.fillStyle = `rgba(${FESTIVE_GOLD}, ${0.22 + twinkle * 0.6})`;
    drawFourPointStar(ctx, f.size * (0.75 + twinkle * 0.25));
  }

  ctx.restore();
}

export function SeasonCanvas({
  enabled,
  paused = false,
  particleRgb,
  weather,
  season,
  festive = null
}: Props) {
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

    const festoons: Festoon[] = festive
      ? Array.from({ length: FESTOON_COUNT[festive] }, () => makeFestoon(festive, width, height))
      : [];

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

      if (festive) {
        for (const f of festoons) {
          f.phase += 0.03;
          f.rot += f.vrot;
          f.y += f.vy;
          f.x += f.vx + (f.vy === 0 ? 0 : Math.sin(f.phase * 0.5) * 0.16);

          if (f.y > height + 20) {
            f.y = -20;
            f.x = Math.random() * width;
          } else if (f.y < -20) {
            f.y = height + 20;
            f.x = Math.random() * width;
          }
          if (f.x < -20) f.x = width + 20;
          if (f.x > width + 20) f.x = -20;

          drawFestoon(ctx, festive, f);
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
  }, [enabled, paused, particleRgb, weather, season, festive]);

  return <canvas ref={canvasRef} className="season-canvas" aria-hidden="true" />;
}
