import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { TouchVfxStyle } from "../../packs/types";

export interface TouchVfxHandle {
  burst: (x: number, y: number, accentHex?: string, mood?: "blush" | "sparkle" | "anger" | "calm") => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  rot: number;
  vrot: number;
  color: string;
  kind: "petal" | "dot" | "star" | "ring" | "seal" | "heart";
}

const MAX_PARTICLES = 80;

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
  const sizeRef = useRef<{ w: number; h: number }>({ w: 300, h: 120 });

  const startLoop = () => {
    if (rafRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tick = () => {
      try {
        const list = particlesRef.current;
        const { w, h } = sizeRef.current;
        ctx.clearRect(0, 0, w, h);

        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.life += 1;
          if (p.life < 0) continue;
          if (p.life >= p.maxLife) {
            list.splice(i, 1);
            continue;
          }
          const t = Math.max(0, Math.min(1, p.life / p.maxLife));
          const alpha = Math.max(0, 1 - t * t);
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;

          if (p.kind === "petal") {
            p.vy += 0.04;
            p.vx *= 0.985;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, Math.max(0.5, p.size), Math.max(0.3, p.size * 0.48), 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else if (p.kind === "dot") {
            p.vx *= 0.96;
            p.vy *= 0.96;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.max(0.4, p.size * (1 - t * 0.4)), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else if (p.kind === "star") {
            p.vy += 0.01;
            p.vx *= 0.97;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            const r = Math.max(0.5, p.size * (1 - t * 0.35));
            ctx.beginPath();
            for (let k = 0; k < 4; k++) {
              const a = (k * Math.PI) / 2;
              const b = a + Math.PI / 4;
              if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
              else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
              ctx.lineTo(Math.cos(b) * r * 0.28, Math.sin(b) * r * 0.28);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else if (p.kind === "heart") {
            p.vy -= 0.03;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.globalAlpha = alpha * 0.95;
            ctx.fillStyle = p.color;
            const s = Math.max(1, p.size * (0.8 + t * 0.3));
            ctx.beginPath();
            ctx.moveTo(0, s * 0.35);
            ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.55, -s, 0, -s * 0.35);
            ctx.bezierCurveTo(s * 0.55, -s, s, -s * 0.35, 0, s * 0.35);
            ctx.fill();
            ctx.restore();
          } else if (p.kind === "ring") {
            const radius = Math.max(0.5, p.size + t * 44);
            ctx.save();
            ctx.globalAlpha = alpha * 0.78;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = Math.max(0.8, 2.2 * (1 - t));
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          } else if (p.kind === "seal") {
            const radius = Math.max(2, p.size + t * 34);
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = alpha * 0.85;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, radius * 0.74, 0, Math.PI * 2);
            ctx.stroke();
            for (let k = 0; k < 12; k++) {
              const ang = (k * Math.PI) / 6;
              ctx.beginPath();
              ctx.moveTo(Math.cos(ang) * radius * 0.74, Math.sin(ang) * radius * 0.74);
              ctx.lineTo(Math.cos(ang) * radius, Math.sin(ang) * radius);
              ctx.stroke();
            }
            ctx.restore();
          }
        }

        if (list.length > 0) {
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
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncSize);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      burst(x, y, overrideColor, mood = "calm") {
        if (style === "none") return;
        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) return;

        const list = particlesRef.current;
        const baseColor =
          mood === "blush"
            ? "#f2a4b6"
            : mood === "anger"
              ? "#e64a5b"
              : mood === "sparkle"
                ? "#ecd08a"
                : overrideColor ?? accentHex;

        const push = (p: Particle) => {
          if (list.length >= MAX_PARTICLES) list.shift();
          list.push(p);
        };

        if (style === "petals") {
          push({ x, y, vx: 0, vy: 0, life: 0, maxLife: 24, size: 8, rot: 0, vrot: 0, color: baseColor, kind: "ring" });
          const count = mood === "blush" ? 9 : 11;
          for (let i = 0; i < count; i++) {
            const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
            const spd = 1.4 + Math.random() * 2.2;
            push({
              x, y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 0.7,
              life: 0,
              maxLife: 34 + Math.floor(Math.random() * 14),
              size: 5.5 + Math.random() * 3.5,
              rot: Math.random() * Math.PI,
              vrot: (Math.random() - 0.5) * 0.16,
              color: i % 3 === 0 ? "#f7e9dc" : baseColor,
              kind: mood === "blush" && i % 3 === 0 ? "heart" : "petal"
            });
          }
        } else if (style === "ink_ripple") {
          push({ x, y, vx: 0, vy: 0, life: 0, maxLife: 30, size: 6, rot: 0, vrot: 0, color: baseColor, kind: "ring" });
          push({ x, y, vx: 0, vy: 0, life: -5, maxLife: 34, size: 2, rot: 0, vrot: 0, color: "#efe5de", kind: "ring" });
          for (let i = 0; i < 8; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 1.1 + Math.random() * 1.9;
            push({
              x, y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              life: 0,
              maxLife: 24 + Math.floor(Math.random() * 10),
              size: 2.2 + Math.random() * 2.5,
              rot: 0, vrot: 0,
              color: i % 2 === 0 ? baseColor : "#efe5de",
              kind: "dot"
            });
          }
        } else if (style === "starlight") {
          for (let i = 0; i < 10; i++) {
            const ang = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.3;
            const spd = 1.2 + Math.random() * 2.3;
            push({
              x, y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 0.4,
              life: 0,
              maxLife: 30 + Math.floor(Math.random() * 14),
              size: 6 + Math.random() * 5,
              rot: Math.random() * Math.PI,
              vrot: (Math.random() - 0.5) * 0.1,
              color: i % 2 === 0 ? "#edd08a" : baseColor,
              kind: "star"
            });
          }
        } else if (style === "arcane_seal") {
          push({
            x, y, vx: 0, vy: 0, life: 0, maxLife: 34, size: 14, rot: 0, vrot: 0.045,
            color: mood === "anger" ? "#e85c6b" : "#e2be78", kind: "seal"
          });
          for (let i = 0; i < 6; i++) {
            const ang = (Math.PI * 2 * i) / 6;
            push({
              x, y,
              vx: Math.cos(ang) * 1.9,
              vy: Math.sin(ang) * 1.9,
              life: 0,
              maxLife: 24,
              size: 5,
              rot: 0, vrot: 0.08,
              color: "#f5e6d2",
              kind: "star"
            });
          }
        }

        startLoop();
      }
    }),
    [style, accentHex]
  );

  return <canvas ref={canvasRef} className={className ?? "touch-vfx-canvas"} aria-hidden="true" />;
});
