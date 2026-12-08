import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  rx: number;
  ry: number;
  vy: number;
  vx: number;
  angle: number;
  spin: number;
  sway: number;
  isGold: boolean;
  alpha: number;
}

export function PetalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const count = reduced ? 10 : w < 640 ? 28 : 42;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const isGold = i % 3 === 0;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        rx: isGold ? 1.4 + Math.random() * 1.4 : 4.5 + Math.random() * 4.5,
        ry: isGold ? 1.4 + Math.random() * 1.4 : 2.5 + Math.random() * 2.5,
        vy: isGold ? -0.25 - Math.random() * 0.45 : 0.35 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.25,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02,
        sway: Math.random() * Math.PI * 2,
        isGold,
        alpha: isGold ? 0.4 + Math.random() * 0.5 : 0.45 + Math.random() * 0.35,
      };
    });

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduced) {
          p.y += p.vy;
          p.sway += 0.018;
          p.x += p.vx + Math.sin(p.sway) * 0.28;
          p.angle += p.spin;
          if (p.isGold && p.y < -16) {
            p.y = h + 16;
            p.x = Math.random() * w;
          } else if (!p.isGold && p.y > h + 16) {
            p.y = -16;
            p.x = Math.random() * w;
          }
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.isGold
          ? `rgba(212, 175, 101, ${p.alpha})`
          : `rgba(161, 13, 37, ${p.alpha})`;
        ctx.beginPath();
        if (p.isGold) {
          ctx.arc(0, 0, p.rx, 0, Math.PI * 2);
        } else {
          ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }
      if (!reduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
