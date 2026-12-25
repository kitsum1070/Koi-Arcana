import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { TouchVfxStyle } from "../../packs/types";

export type TouchMood = "blush" | "sparkle" | "anger" | "calm";

export interface TouchVfxHandle {
  burst: (x: number, y: number, accentHex?: string, mood?: TouchMood) => void;
  trail: (x: number, y: number, accentHex?: string) => void;
}

type ParticleKind =
  | "ring"
  | "ink_ring"
  | "blot"
  | "petal"
  | "heart"
  | "star"
  | "mote"
  | "flash"
  | "seal"
  | "spike"
  | "stamp";

interface Particle {
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  ttl: number;
  size: number;
  rot: number;
  vrot: number;
  phase: number;
  color: string;
  accent?: string;
  chart?: number;
  stamp?: Exclude<TouchVfxStyle, "none">;
}

interface Constellation {
  stars: ReadonlyArray<readonly [x: number, y: number, size: number]>;
  links: ReadonlyArray<readonly [from: number, to: number]>;
}

const MAX_PARTICLES = 96;
const FRAME_MS = 1000 / 60;
const MAX_STEP_MS = 50;
const TAU = Math.PI * 2;

const PARCHMENT = "#efe5de";
const GOLD = "#d6ae66";
const GOLD_LIGHT = "#ebd09b";
const BLUSH = "#f2a4b6";
const ANGER = "#e64a5b";
const INK_EDGE = "rgba(13, 9, 11, 0.34)";

const SEAL_TTL = 940;
const SEAL_RELEASE = 560;
const SEAL_RADIUS = 54;
const SEAL_DIVISIONS = 48;

const CONSTELLATIONS: readonly Constellation[] = [
  {
    stars: [[-0.95, -0.3, 4.2], [-0.45, 0.36, 5.4], [0.02, -0.14, 6.2], [0.48, 0.44, 5], [0.94, -0.34, 4.4]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]]
  },
  {
    stars: [
      [-0.98, 0.32, 4.6], [-0.56, 0.02, 4.4], [-0.2, 0.06, 5], [0.16, 0.16, 3.6],
      [0.28, 0.62, 4.6], [0.86, 0.46, 4.4], [0.84, -0.08, 6]
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]
  },
  {
    stars: [[0.1, -0.96, 6.2], [0, -0.24, 5], [-0.08, 0.92, 4.4], [-0.82, -0.46, 4.4], [0.84, 0.06, 4.6]],
    links: [[0, 1], [1, 2], [3, 1], [1, 4]]
  },
  {
    stars: [
      [-0.56, -0.78, 6], [0.5, -0.66, 4.4], [-0.2, 0.06, 4], [0.02, 0, 4],
      [0.24, -0.06, 4], [-0.42, 0.8, 4.4], [0.6, 0.72, 6.2]
    ],
    links: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]]
  },
  {
    stars: [
      [-0.9, -0.62, 4], [-0.52, -0.2, 4.4], [-0.1, 0.3, 4.2], [0.32, 0.76, 5.8],
      [0.5, 0.16, 4], [0.62, -0.38, 5], [0.94, -0.7, 4], [0.36, -0.86, 4.2]
    ],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 5]]
  }
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const span = (age: number, from: number, to: number) => clamp01((age - from) / (to - from));

function withAlpha(hex: string, alpha: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return `rgba(239, 229, 222, ${alpha})`;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function petalPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.92, -s * 0.5, s * 0.76, s * 0.6, s * 0.2, s);
  ctx.lineTo(0, s * 0.7);
  ctx.lineTo(-s * 0.2, s);
  ctx.bezierCurveTo(-s * 0.76, s * 0.6, -s * 0.92, -s * 0.5, 0, -s);
  ctx.closePath();
}

function heartPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.55, -s, 0, -s * 0.35);
  ctx.bezierCurveTo(s * 0.55, -s, s, -s * 0.35, 0, s * 0.35);
  ctx.closePath();
}

function starPath(ctx: CanvasRenderingContext2D, r: number) {
  const c = r * 0.16;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.quadraticCurveTo(c, c, 0, r);
  ctx.quadraticCurveTo(-c, c, -r, 0);
  ctx.quadraticCurveTo(-c, -c, 0, -r);
  ctx.quadraticCurveTo(c, -c, r, 0);
  ctx.closePath();
}

function diamondPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - r, cy);
  ctx.closePath();
}

function inkRingPath(ctx: CanvasRenderingContext2D, r: number, width: number, phase: number) {
  const steps = 44;
  const widthAt = (a: number) =>
    width * (0.22 + 0.78 * (0.5 + 0.5 * Math.sin(a + phase))) * (0.85 + 0.15 * Math.sin(a * 4 + phase * 1.7));
  ctx.beginPath();
  for (let k = 0; k <= steps; k++) {
    const a = (k / steps) * TAU;
    const ro = r + widthAt(a) / 2;
    if (k === 0) ctx.moveTo(Math.cos(a) * ro, Math.sin(a) * ro);
    else ctx.lineTo(Math.cos(a) * ro, Math.sin(a) * ro);
  }
  for (let k = steps; k >= 0; k--) {
    const a = (k / steps) * TAU;
    const ri = Math.max(0, r - widthAt(a) / 2);
    ctx.lineTo(Math.cos(a) * ri, Math.sin(a) * ri);
  }
  ctx.closePath();
}

function strokeInked(ctx: CanvasRenderingContext2D, color: string, width: number) {
  ctx.strokeStyle = INK_EDGE;
  ctx.lineWidth = width + 1.8;
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function fillInked(ctx: CanvasRenderingContext2D, color: string) {
  ctx.fillStyle = color;
  ctx.strokeStyle = INK_EDGE;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fill();
}

function sealRingPath(ctx: CanvasRenderingContext2D, r: number, from: number, sweep: number, hold: number) {
  ctx.beginPath();
  if (hold >= 1) {
    ctx.arc(0, 0, r, from, from + TAU * sweep);
    return;
  }
  const half = (TAU / 8) * hold;
  for (let k = 0; k < 4; k++) {
    const mid = from + TAU / 8 + (k * TAU) / 4;
    ctx.moveTo(Math.cos(mid - half) * r, Math.sin(mid - half) * r);
    ctx.arc(0, 0, r, mid - half, mid + half);
  }
}

function drawSeal(
  ctx: CanvasRenderingContext2D,
  radius: number,
  age: number,
  tilt: number,
  chart: Constellation,
  color: string,
  accent: string
) {
  const alpha = ctx.globalAlpha;
  const top = -Math.PI / 2;
  const open = easeOut(span(age, 0, 300));
  const sweep = easeOut(span(age, 0, 280));
  const release = span(age, SEAL_RELEASE, SEAL_TTL);
  const hold = 1 - easeOut(release);
  const dialAlpha = alpha * (1 - release ** 2);
  const r = radius * (0.7 + 0.3 * open) + 6 * easeOut(release);
  const band = r * 0.83;

  const skyRadius = r * 1.16;
  const sky = ctx.createRadialGradient(0, 0, 0, 0, 0, skyRadius);
  sky.addColorStop(0, "rgba(13, 9, 11, 0.2)");
  sky.addColorStop(0.84, "rgba(13, 9, 11, 0.46)");
  sky.addColorStop(1, "rgba(13, 9, 11, 0)");
  ctx.globalAlpha = alpha * open * (1 - release) ** 2;
  ctx.fillStyle = sky;
  ctx.beginPath();
  ctx.arc(0, 0, skyRadius, 0, TAU);
  ctx.fill();

  ctx.save();
  ctx.rotate(-1.15 * (1 - easeOut(span(age, 0, 460))));
  ctx.globalAlpha = dialAlpha;

  sealRingPath(ctx, r, top, sweep, hold);
  strokeInked(ctx, color, 1.5);
  sealRingPath(ctx, band, top, sweep, hold);
  strokeInked(ctx, color, 0.9);

  const reached = Math.floor(SEAL_DIVISIONS * sweep + 0.001);
  ctx.beginPath();
  for (let k = 0; k < reached; k++) {
    const a = top + (k * TAU) / SEAL_DIVISIONS;
    const length = (k % 4 === 0 ? r - band : r * 0.07) * hold;
    ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a) * (r - length), Math.sin(a) * (r - length));
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.9;
  ctx.stroke();

  for (let k = 0; k < 4; k++) {
    const pop = easeOut(span(age, 40 + k * 60, 150 + k * 60));
    if (pop <= 0) continue;
    const a = top + (k * TAU) / 4;
    const reach = r + 4 + 7 * easeOut(release);
    diamondPath(ctx, Math.cos(a) * reach, Math.sin(a) * reach, 3.2 * pop * (1 - release * 0.6));
    fillInked(ctx, color);
  }

  if (sweep < 1) {
    ctx.save();
    ctx.rotate(top + TAU * sweep);
    ctx.translate(r, 0);
    starPath(ctx, 8);
    fillInked(ctx, PARCHMENT);
    ctx.restore();
  }
  ctx.restore();

  const ecliptic = easeOut(span(age, 90, 380));
  if (ecliptic > 0) {
    ctx.save();
    ctx.rotate(tilt + 2.1 * (1 - easeOut(span(age, 90, 620))));
    ctx.globalAlpha = dialAlpha * 0.85;
    ctx.beginPath();
    ctx.arc(0, -band * 0.36, band * 0.64, top, top + TAU * ecliptic * hold);
    strokeInked(ctx, accent, 1.1);
    ctx.restore();
  }

  const reach = band * 0.72;
  const starAt = (i: number) => 130 + i * 36;
  ctx.save();
  ctx.rotate(tilt);

  ctx.globalAlpha = alpha * (1 - span(age, SEAL_RELEASE, SEAL_RELEASE + 200));
  ctx.beginPath();
  for (const [from, to] of chart.links) {
    const start = starAt(Math.max(from, to));
    const drawn = easeOut(span(age, start, start + 120));
    if (drawn <= 0) continue;
    const near = chart.stars[Math.min(from, to)];
    const far = chart.stars[Math.max(from, to)];
    ctx.moveTo(near[0] * reach, near[1] * reach);
    ctx.lineTo((near[0] + (far[0] - near[0]) * drawn) * reach, (near[1] + (far[1] - near[1]) * drawn) * reach);
  }
  strokeInked(ctx, PARCHMENT, 0.9);

  ctx.globalAlpha = alpha * (1 - span(age, SEAL_RELEASE + 120, SEAL_TTL) ** 2);
  const drift = 1 + 0.42 * easeOut(release);
  chart.stars.forEach(([sx, sy, size], i) => {
    const pop = span(age, starAt(i), starAt(i) + 170);
    if (pop <= 0) return;
    const scale = (easeOut(pop) + 0.55 * Math.sin(pop * Math.PI)) * (1 - 0.45 * release);
    ctx.save();
    ctx.translate(sx * reach * drift, sy * reach * drift);
    ctx.rotate(-tilt);
    starPath(ctx, size * scale);
    fillInked(ctx, i % 2 === 0 ? PARCHMENT : GOLD_LIGHT);
    ctx.restore();
  });
  ctx.restore();

  const strike = span(age, 0, 210);
  if (strike < 1) {
    ctx.save();
    ctx.globalAlpha = alpha * (1 - strike ** 2);
    ctx.rotate(strike * 0.5);
    starPath(ctx, 20 * (1 - easeOut(strike) * 0.8));
    fillInked(ctx, PARCHMENT);
    ctx.restore();
  }
}

function drawStamp(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.fillStyle = p.color;
  ctx.strokeStyle = INK_EDGE;
  ctx.lineWidth = 1;
  if (p.stamp === "petals") {
    for (let k = 0; k < 5; k++) {
      ctx.save();
      ctx.rotate((k * TAU) / 5);
      ctx.translate(0, -9.5);
      ctx.rotate(Math.PI);
      petalPath(ctx, 7.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, TAU);
    ctx.fill();
  } else if (p.stamp === "ink_ripple") {
    inkRingPath(ctx, 17, 5, p.phase);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, TAU);
    ctx.fill();
  } else if (p.stamp === "starlight") {
    starPath(ctx, 17);
    ctx.fill();
    ctx.stroke();
  } else if (p.stamp === "arcane_seal") {
    drawSeal(ctx, p.size, SEAL_RELEASE, p.rot, CONSTELLATIONS[p.chart ?? 0], p.color, p.accent ?? p.color);
  }
}

function stepAndDraw(ctx: CanvasRenderingContext2D, p: Particle, f: number) {
  const t = clamp01(p.age / p.ttl);
  const fade = 1 - t * t;

  ctx.save();
  switch (p.kind) {
    case "ring": {
      ctx.globalAlpha = fade * 0.72;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(0.6, 2.2 * (1 - t));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size + easeOut(t) * 40, 0, TAU);
      ctx.stroke();
      break;
    }
    case "ink_ring": {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = fade * 0.74;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = INK_EDGE;
      ctx.lineWidth = 0.75;
      inkRingPath(ctx, p.size + easeOut(t) * 44, 0.8 + 5.6 * (1 - t), p.phase);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "blot": {
      const drag = Math.pow(0.9, f);
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * f;
      p.y += p.vy * f;
      ctx.globalAlpha = fade * 0.82;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.4, p.size * (0.6 + 0.7 * easeOut(t))), 0, TAU);
      ctx.fill();
      ctx.strokeStyle = INK_EDGE;
      ctx.lineWidth = 0.75;
      ctx.stroke();
      break;
    }
    case "petal": {
      p.vy += 0.045 * f;
      p.vx *= Math.pow(0.985, f);
      p.x += (p.vx + Math.sin(p.age * 0.005 + p.phase) * 0.5) * f;
      p.y += p.vy * f;
      p.rot += p.vrot * f;
      const flip = Math.abs(Math.cos(p.age * 0.009 + p.phase));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(0.3 + 0.7 * flip, 1);
      ctx.globalAlpha = fade * (0.8 + 0.2 * flip);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = INK_EDGE;
      ctx.lineWidth = 1;
      petalPath(ctx, p.size);
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "heart": {
      p.vy -= 0.03 * f;
      p.x += (p.vx + Math.sin(p.age * 0.008 + p.phase) * 0.3) * f;
      p.y += p.vy * f;
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = fade * 0.95;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = INK_EDGE;
      ctx.lineWidth = 1;
      heartPath(ctx, Math.max(1, p.size * (0.8 + t * 0.3)));
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "star": {
      p.vy += 0.012 * f;
      p.vx *= Math.pow(0.97, f);
      p.vy *= Math.pow(0.985, f);
      p.x += p.vx * f;
      p.y += p.vy * f;
      p.rot += p.vrot * f;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = fade * (0.62 + 0.38 * Math.sin(p.age * 0.028 + p.phase));
      ctx.fillStyle = p.color;
      ctx.strokeStyle = INK_EDGE;
      ctx.lineWidth = 1;
      starPath(ctx, Math.max(0.6, p.size * (1 - t * 0.35)));
      ctx.fill();
      ctx.stroke();
      break;
    }
    case "mote": {
      const drag = Math.pow(0.95, f);
      p.vx *= drag;
      p.vy = p.vy * drag - 0.006 * f;
      p.x += p.vx * f;
      p.y += p.vy * f;
      ctx.globalAlpha = fade * (0.55 + 0.45 * Math.sin(p.age * 0.02 + p.phase));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, TAU);
      ctx.fill();
      break;
    }
    case "flash": {
      const r = p.size * (0.5 + 0.5 * easeOut(t));
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      glow.addColorStop(0, withAlpha(p.color, 0.5 * (1 - t)));
      glow.addColorStop(1, withAlpha(p.color, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, TAU);
      ctx.fill();
      break;
    }
    case "seal": {
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = 0.95;
      drawSeal(ctx, p.size, p.age, p.rot, CONSTELLATIONS[p.chart ?? 0], p.color, p.accent ?? p.color);
      break;
    }
    case "spike": {
      const from = 12 + easeOut(t) * 26;
      const len = p.size * (1 - t * 0.55);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(from, -1.7);
      ctx.lineTo(from + len, 0);
      ctx.lineTo(from, 1.7);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "stamp": {
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = (t < 0.15 ? t / 0.15 : 1 - ((t - 0.15) / 0.85) ** 2) * 0.9;
      drawStamp(ctx, p);
      break;
    }
  }
  ctx.restore();
}

function moodColor(mood: TouchMood, fallback: string): string {
  if (mood === "blush") return BLUSH;
  if (mood === "anger") return ANGER;
  if (mood === "sparkle") return GOLD_LIGHT;
  return fallback;
}

interface Props {
  style: TouchVfxStyle;
  accentHex: string;
  className?: string;
}

export const TouchVfxCanvas = forwardRef<TouchVfxHandle, Props>(function TouchVfxCanvas(
  { style, accentHex, className },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const lastTickRef = useRef<number>(0);
  const reducedRef = useRef<boolean>(false);
  const chartRef = useRef<number>(0);
  const sizeRef = useRef<{ w: number; h: number }>({ w: 300, h: 120 });

  const startLoop = () => {
    if (rafRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tick = (now: number) => {
      try {
        const list = particlesRef.current;
        const { w, h } = sizeRef.current;
        const dt = Math.max(0, Math.min(MAX_STEP_MS, now - lastTickRef.current));
        lastTickRef.current = now;
        const f = dt / FRAME_MS;
        ctx.clearRect(0, 0, w, h);

        let kept = 0;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          p.age += dt;
          if (p.age >= p.ttl) continue;
          list[kept++] = p;
          if (p.age < 0) continue;
          stepAndDraw(ctx, p, f);
        }
        list.length = kept;

        if (kept > 0) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          rafRef.current = 0;
          ctx.clearRect(0, 0, w, h);
        }
      } catch {
        rafRef.current = 0;
        particlesRef.current = [];
      }
    };

    lastTickRef.current = performance.now();
    rafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const syncSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = Math.max(120, Math.round(parent.clientWidth));
      const h = Math.max(60, Math.round(parent.clientHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    syncSize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncSize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", syncSize);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reducedRef.current = motionQuery.matches;
    };
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncSize);
      motionQuery.removeEventListener("change", syncMotion);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, []);

  useImperativeHandle(
    ref,
    () => {
      const push = (p: Partial<Particle> & Pick<Particle, "kind" | "x" | "y" | "ttl" | "color">) => {
        const list = particlesRef.current;
        if (list.length >= MAX_PARTICLES) list.shift();
        list.push({ vx: 0, vy: 0, age: 0, size: 1, rot: 0, vrot: 0, phase: rand(0, TAU), ...p });
      };

      const sealMark = (mood: TouchMood, base: string) => {
        const { w, h } = sizeRef.current;
        const count = CONSTELLATIONS.length;
        chartRef.current = (chartRef.current + 1 + Math.floor(Math.random() * (count - 1))) % count;
        return {
          size: Math.min(SEAL_RADIUS, Math.min(w, h) * 0.42),
          rot: rand(-0.3, 0.3),
          chart: chartRef.current,
          color: mood === "anger" ? ANGER : GOLD,
          accent: base
        };
      };

      return {
        burst(x, y, overrideColor, mood = "calm") {
          if (style === "none") return;
          const base = moodColor(mood, overrideColor ?? accentHex);

          if (reducedRef.current) {
            const stampColor = style === "starlight" && mood === "calm" ? GOLD_LIGHT : base;
            particlesRef.current = particlesRef.current.filter((p) => p.kind !== "stamp");
            push({
              kind: "stamp",
              x,
              y,
              ttl: 460,
              stamp: style,
              color: stampColor,
              ...(style === "arcane_seal" ? sealMark(mood, base) : null)
            });
            startLoop();
            return;
          }

          if (style === "petals") {
            push({ kind: "ring", x, y, ttl: 420, size: 8, color: base });
            for (let i = 0; i < 10; i++) {
              const ang = (TAU * i) / 10 + rand(-0.22, 0.22);
              const spd = rand(1.5, 3.6);
              push({
                kind: "petal",
                x,
                y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 0.8,
                ttl: rand(620, 880),
                size: rand(5, 8),
                rot: rand(0, TAU),
                vrot: rand(-0.09, 0.09),
                color: i % 3 === 0 ? PARCHMENT : base
              });
            }
          } else if (style === "ink_ripple") {
            push({ kind: "blot", x, y, ttl: 300, size: 6, color: base });
            push({ kind: "ink_ring", x, y, ttl: 520, size: 7, rot: rand(0, TAU), color: base });
            push({ kind: "ink_ring", x, y, age: -90, ttl: 560, size: 3, rot: rand(0, TAU), color: PARCHMENT });
            for (let i = 0; i < 8; i++) {
              const ang = rand(0, TAU);
              const spd = rand(2.2, 5.4);
              push({
                kind: "blot",
                x,
                y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                ttl: rand(380, 560),
                size: rand(1.6, 3.6),
                color: i % 2 === 0 ? base : PARCHMENT
              });
            }
          } else if (style === "starlight") {
            push({ kind: "flash", x, y, ttl: 280, size: 38, color: GOLD_LIGHT });
            for (let i = 0; i < 9; i++) {
              const ang = (TAU * i) / 9 + rand(-0.18, 0.18);
              const spd = rand(1.3, 3.5);
              push({
                kind: "star",
                x,
                y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 0.4,
                ttl: rand(520, 780),
                size: rand(5.5, 10.5),
                rot: rand(0, Math.PI),
                vrot: rand(-0.05, 0.05),
                color: i % 2 === 0 ? GOLD_LIGHT : base
              });
            }
            for (let i = 0; i < 5; i++) {
              const ang = rand(0, TAU);
              const spd = rand(0.6, 1.8);
              push({
                kind: "mote",
                x,
                y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                ttl: rand(680, 940),
                size: rand(0.9, 1.6),
                color: PARCHMENT
              });
            }
          } else if (style === "arcane_seal") {
            for (const p of particlesRef.current) {
              if (p.kind === "seal") p.age = Math.max(p.age, SEAL_RELEASE);
            }
            push({ kind: "seal", x, y, ttl: SEAL_TTL, ...sealMark(mood, base) });
          }

          if (mood === "blush") {
            for (let i = 0; i < 3; i++) {
              push({
                kind: "heart",
                x: x + (i - 1) * 13,
                y: y - 4,
                vx: (i - 1) * 0.28,
                vy: -0.5,
                age: -i * 70,
                ttl: 700,
                size: rand(5, 7),
                color: BLUSH
              });
            }
          } else if (mood === "anger") {
            for (let i = 0; i < 5; i++) {
              push({
                kind: "spike",
                x,
                y,
                ttl: 260,
                size: rand(11, 17),
                rot: (TAU * i) / 5 + rand(-0.3, 0.3),
                color: ANGER
              });
            }
          } else if (mood === "sparkle" && style !== "starlight") {
            for (let i = 0; i < 3; i++) {
              const ang = -Math.PI / 2 + (i - 1) * 0.9;
              push({
                kind: "star",
                x,
                y,
                vx: Math.cos(ang) * 2.1,
                vy: Math.sin(ang) * 2.1,
                age: -i * 50,
                ttl: 560,
                size: rand(5.5, 8),
                vrot: 0.04,
                color: GOLD_LIGHT
              });
            }
          }

          startLoop();
        },

        trail(x, y, overrideColor) {
          if (style === "none" || reducedRef.current) return;
          const base = overrideColor ?? accentHex;
          const vx = rand(-0.5, 0.5);
          if (style === "petals") {
            push({
              kind: "petal",
              x,
              y,
              vx,
              vy: rand(-0.6, 0.1),
              ttl: rand(460, 620),
              size: rand(3.6, 5.2),
              rot: rand(0, TAU),
              vrot: rand(-0.08, 0.08),
              color: Math.random() < 0.4 ? PARCHMENT : base
            });
          } else if (style === "ink_ripple") {
            push({ kind: "blot", x, y, vx, vy: rand(-0.4, 0.4), ttl: rand(320, 440), size: rand(1.8, 3), color: base });
          } else {
            push({
              kind: "star",
              x,
              y,
              vx,
              vy: rand(-0.9, -0.2),
              ttl: rand(380, 520),
              size: rand(3.4, 5.4),
              rot: rand(0, Math.PI),
              vrot: rand(-0.05, 0.05),
              color: style === "arcane_seal" ? GOLD : GOLD_LIGHT
            });
          }
          startLoop();
        }
      };
    },
    [style, accentHex]
  );

  return <canvas ref={canvasRef} className={className ?? "touch-vfx-canvas"} aria-hidden="true" />;
});
