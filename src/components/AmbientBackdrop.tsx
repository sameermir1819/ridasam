"use client";

import { useEffect, useRef } from "react";

interface AmbientBackdropProps {
  dimmed?: boolean;
}

interface StarParticle {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  hue: string;
}

interface FireflyParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  size: number;
}

export function AmbientBackdrop({ dimmed = false }: AmbientBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    // Pre-render firefly glow sprite once instead of creating 22 gradients per frame
    const sprite = document.createElement("canvas");
    sprite.width = 32;
    sprite.height = 32;
    const sctx = sprite.getContext("2d");
    if (sctx) {
      const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255, 233, 184, 1)");
      grad.addColorStop(0.4, "rgba(246, 168, 215, 0.45)");
      grad.addColorStop(1, "rgba(199, 166, 255, 0)");
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 32, 32);
    }

    const starCount = Math.min(75, Math.floor((w * h) / 18000));
    const hues = ["255, 244, 224", "244, 182, 231", "199, 166, 255"];
    const stars: StarParticle[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.82,
      r: Math.random() * 1.4 + 0.5,
      alpha: Math.random(),
      speed: (Math.random() * 0.014 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
      hue: hues[i % hues.length],
    }));

    const fireflyCount = prefersReduced ? 6 : 14;
    const fireflies: FireflyParticle[] = Array.from(
      { length: fireflyCount },
      () => ({
        x: Math.random() * w,
        y: h * 0.3 + Math.random() * (h * 0.62),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        size: 16 + Math.random() * 14,
      })
    );

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / w - 0.5) * 14;
      pointerRef.current.y = (e.clientY / h - 0.5) * 10;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let rafId = 0;
    const render = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const px = prefersReduced ? 0 : pointerRef.current.x;
      const py = prefersReduced ? 0 : pointerRef.current.y;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReduced) {
          s.alpha += s.speed;
          if (s.alpha >= 1 || s.alpha <= 0.15) s.speed *= -1;
        }
        ctx.fillStyle = `rgba(${s.hue}, ${Math.max(0.15, Math.min(1, s.alpha)).toFixed(2)})`;
        ctx.fillRect(s.x + px * 0.3, s.y + py * 0.3, s.r * 1.6, s.r * 1.6);
      }

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        if (!prefersReduced) {
          f.x += f.vx + Math.sin(time * 0.001 + f.phase) * 0.16;
          f.y += f.vy + Math.cos(time * 0.0012 + f.phase) * 0.12;
          if (f.x < -20) f.x = w + 20;
          if (f.x > w + 20) f.x = -20;
          if (f.y < h * 0.2) f.y = h * 0.9;
          if (f.y > h + 20) f.y = h * 0.3;
        }
        ctx.globalAlpha = 0.45 + 0.5 * Math.sin(time * 0.003 + f.phase);
        ctx.drawImage(
          sprite,
          f.x + px * 0.6 - f.size / 2,
          f.y + py * 0.6 - f.size / 2,
          f.size,
          f.size
        );
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-500 ${
        dimmed ? "opacity-30" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      {/* Pre-baked layered gradients (zero expensive blur-3xl repaints) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(246, 168, 215, 0.14) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(155, 118, 255, 0.16) 0%, transparent 45%), radial-gradient(circle at 50% 22%, rgba(92, 54, 152, 0.42) 0%, rgba(26, 17, 56, 0.85) 48%, #070615 100%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
