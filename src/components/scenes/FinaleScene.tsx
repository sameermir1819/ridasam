"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { FAIRYTALE_CONFIG } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";

interface FinaleSceneProps {
  onReplay: () => void;
}

interface FinaleParticle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  r: number;
  color: string;
}

export function FinaleScene({ onReplay }: FinaleSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [formed, setFormed] = useState(false);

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

    const sampleNameTargets = (width: number, height: number) => {
      const off = document.createElement("canvas");
      const ow = Math.min(760, Math.floor(width * 0.88));
      const oh = 220;
      off.width = ow;
      off.height = oh;
      const octx = off.getContext("2d");
      if (!octx) return [];

      octx.clearRect(0, 0, ow, oh);
      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      const fontSize = Math.min(165, Math.floor(ow * 0.28));
      octx.font = `600 ${fontSize}px "Cinzel", Georgia, serif`;
      octx.fillText(FAIRYTALE_CONFIG.recipientName, ow / 2, oh / 2);

      const data = octx.getImageData(0, 0, ow, oh).data;
      const points: { x: number; y: number }[] = [];
      const step = width < 640 ? 3 : 4;
      for (let y = 0; y < oh; y += step) {
        for (let x = 0; x < ow; x += step) {
          if (data[(y * ow + x) * 4 + 3] > 128) {
            points.push({
              x: width / 2 - ow / 2 + x,
              y: height * (width < 640 ? 0.28 : 0.34) - oh / 2 + y,
            });
          }
        }
      }
      return points;
    };

    const targets = sampleNameTargets(w, h);
    const total = Math.max(700, Math.min(950, targets.length));
    const palette = ["#FFE9B8", "#F6A8D7", "#C7A6FF", "#FFF6FF"];

    const particles: FinaleParticle[] = Array.from({ length: total }, (_, i) => {
      const t =
        targets.length > 0
          ? targets[i % targets.length]
          : { x: w / 2, y: h * 0.34 };
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.max(w, h) * (0.35 + Math.random() * 0.3);
      return {
        x: prefersReduced ? t.x : w / 2 + Math.cos(angle) * dist,
        y: prefersReduced ? t.y : h / 2 + Math.sin(angle) * dist,
        tx: t.x + (Math.random() - 0.5) * 1.5,
        ty: t.y + (Math.random() - 0.5) * 1.5,
        r: Math.random() * 1.8 + 1.4,
        color: palette[i % palette.length],
      };
    });

    const timer = window.setTimeout(() => setFormed(true), prefersReduced ? 80 : 850);

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize, { passive: true });

    let rafId = 0;
    let settledFrames = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      let maxDelta = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.x += dx * 0.095;
        p.y += dy * 0.095;
        const abs = Math.abs(dx) + Math.abs(dy);
        if (abs > maxDelta) maxDelta = abs;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.r, p.r);
      }
      if (maxDelta < 0.4) {
        settledFrames += 1;
      } else {
        settledFrames = 0;
      }
      if (settledFrames < 12) {
        rafId = window.requestAnimationFrame(render);
      }
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-end overflow-x-hidden bg-[#04030c]/70 px-5 pb-20 pt-16 text-center transition-colors duration-1000">
      {/* Gathering Particle Name Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Blooming Flowers Around Her Name */}
      {formed && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[
            { left: "16%", top: "28%", delay: 0 },
            { left: "80%", top: "28%", delay: 0.2 },
            { left: "24%", top: "45%", delay: 0.35 },
            { left: "74%", top: "45%", delay: 0.5 },
          ].map((pos, idx) => (
            <motion.svg
              key={idx}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.9 }}
              transition={{ duration: 0.9, delay: pos.delay, type: "spring" }}
              style={{ left: pos.left, top: pos.top }}
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <circle cx="24" cy="14" r="7" fill="#F6A8D7" fillOpacity="0.85" />
              <circle cx="15" cy="23" r="7" fill="#C7A6FF" fillOpacity="0.85" />
              <circle cx="33" cy="23" r="7" fill="#C7A6FF" fillOpacity="0.85" />
              <circle cx="24" cy="31" r="7" fill="#F6A8D7" fillOpacity="0.85" />
              <circle cx="24" cy="23" r="4.5" fill="#FFE9B8" />
            </motion.svg>
          ))}

          {/* Soft Floating Hearts & Butterfly */}
          {[0, 1, 2, 3].map((i) => (
            <motion.svg
              key={`heart-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: [0.3, 0.85, 0.3], y: [-8, -28, -8] }}
              transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.4 }}
              style={{ left: `${20 + i * 19}%`, top: `${18 + (i % 2) * 32}%` }}
              width="20"
              height="18"
              viewBox="0 0 28 26"
              fill="none"
              className="absolute"
            >
              <path
                d="M14 24C14 24 2 16 2 8.2C2 4.3 5 1.2 8.8 1.2C11.1 1.2 13 2.4 14 4.1C15 2.4 16.9 1.2 19.2 1.2C23 1.2 26 4.3 26 8.2C26 16 14 24 14 24Z"
                fill="#F6A8D7"
              />
            </motion.svg>
          ))}
        </div>
      )}

      {/* Closing Message & Replay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: formed ? 1 : 0, y: formed ? 0 : 20 }}
        transition={{ duration: 1.1 }}
        className="relative z-10 max-w-2xl"
      >
        <p className="font-fairytale text-xl italic leading-relaxed text-pink-50 sm:text-2xl md:text-3xl">
          &ldquo;{FAIRYTALE_CONFIG.finale.quote}&rdquo;
        </p>
        <p className="mt-4 text-xs font-medium tracking-[0.22em] text-amber-200/90 uppercase">
          {FAIRYTALE_CONFIG.finale.finalLine}
        </p>

        <button
          type="button"
          onClick={() => {
            fairytaleAudio.playSparkleChime(2);
            onReplay();
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-pink-200/40 bg-[#1a113b]/80 px-6 py-3 text-xs font-medium tracking-[0.16em] text-pink-100 uppercase backdrop-blur-md transition-all hover:scale-105 hover:border-amber-200/75"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{FAIRYTALE_CONFIG.finale.replayLabel}</span>
        </button>
      </motion.div>
    </section>
  );
}
