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
  r: number;
}

export function AmbientBackdrop({ dimmed = false }: AmbientBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const starCount = Math.min(110, Math.floor((w * h) / 14000));
    const hues = ["255, 244, 224", "244, 182, 231", "199, 166, 255"];
    const stars: StarParticle[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.8,
      r: Math.random() * 1.5 + 0.4,
      alpha: Math.random(),
      speed: (Math.random() * 0.012 + 0.004) * (Math.random() < 0.5 ? 1 : -1),
      hue: hues[i % hues.length],
    }));

    const fireflyCount = prefersReduced ? 8 : 22;
    const fireflies: FireflyParticle[] = Array.from(
      { length: fireflyCount },
      () => ({
        x: Math.random() * w,
        y: h * 0.35 + Math.random() * (h * 0.6),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        r: Math.random() * 2.2 + 1.4,
      })
    );

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / w - 0.5) * 18;
      pointerRef.current.y = (e.clientY / h - 0.5) * 12;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove);

    let rafId = 0;
    const render = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const px = prefersReduced ? 0 : pointerRef.current.x;
      const py = prefersReduced ? 0 : pointerRef.current.y;

      for (const s of stars) {
        if (!prefersReduced) {
          s.alpha += s.speed;
          if (s.alpha >= 1 || s.alpha <= 0.15) s.speed *= -1;
        }
        ctx.beginPath();
        ctx.arc(s.x + px * 0.35, s.y + py * 0.35, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${Math.max(0.15, Math.min(1, s.alpha)).toFixed(2)})`;
        ctx.fill();
      }

      for (const f of fireflies) {
        if (!prefersReduced) {
          f.x += f.vx + Math.sin(time * 0.001 + f.phase) * 0.18;
          f.y += f.vy + Math.cos(time * 0.0012 + f.phase) * 0.14;
          if (f.x < -20) f.x = w + 20;
          if (f.x > w + 20) f.x = -20;
          if (f.y < h * 0.2) f.y = h * 0.9;
          if (f.y > h + 20) f.y = h * 0.3;
        }
        const glow = 0.45 + 0.55 * Math.sin(time * 0.003 + f.phase);
        const grad = ctx.createRadialGradient(
          f.x + px * 0.7,
          f.y + py * 0.7,
          0,
          f.x + px * 0.7,
          f.y + py * 0.7,
          f.r * 5
        );
        grad.addColorStop(0, `rgba(255, 233, 184, ${glow.toFixed(2)})`);
        grad.addColorStop(0.5, `rgba(246, 168, 215, ${(glow * 0.4).toFixed(2)})`);
        grad.addColorStop(1, "rgba(199, 166, 255, 0)");
        ctx.beginPath();
        ctx.arc(f.x + px * 0.7, f.y + py * 0.7, f.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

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
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-1000 ${
        dimmed ? "opacity-30" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      {/* Layered Dreamy Midnight-Lavender-Pink Atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 22%, rgba(92, 54, 152, 0.42) 0%, rgba(26, 17, 56, 0.85) 48%, #070615 100%)",
        }}
      />
      <div
        className="absolute -left-24 top-1/4 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "rgba(246, 168, 215, 0.14)" }}
      />
      <div
        className="absolute -right-24 bottom-1/4 h-96 w-96 rounded-full blur-3xl"
        style={{ background: "rgba(155, 118, 255, 0.16)" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
