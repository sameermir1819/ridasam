"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FAIRYTALE_CONFIG } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";

interface TreeSceneProps {
  onNext: () => void;
}

const HEART_NODES = [
  { left: "26%", top: "24%" },
  { left: "40%", top: "16%" },
  { left: "58%", top: "17%" },
  { left: "72%", top: "26%" },
  { left: "22%", top: "40%" },
  { left: "36%", top: "33%" },
  { left: "52%", top: "30%" },
  { left: "66%", top: "38%" },
  { left: "77%", top: "43%" },
];

export function TreeScene({ onNext }: TreeSceneProps) {
  const [lastMsgIdx, setLastMsgIdx] = useState<number | null>(null);
  const [activeHeart, setActiveHeart] = useState<number | null>(null);
  const [clicksCount, setClicksCount] = useState(0);

  const handleHeartClick = (heartIdx: number) => {
    const messages = FAIRYTALE_CONFIG.tree.heartMessages;
    let nextIdx = Math.floor(Math.random() * messages.length);
    // Guarantee no immediate repetition
    if (messages.length > 1 && nextIdx === lastMsgIdx) {
      nextIdx = (nextIdx + 1) % messages.length;
    }
    setLastMsgIdx(nextIdx);
    setActiveHeart(heartIdx);
    setClicksCount((c) => c + 1);
    fairytaleAudio.playSparkleChime(heartIdx % 5);
  };

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-x-hidden px-4 pb-20 pt-14 sm:px-6 md:px-10 md:pt-16">
      {/* Drifting Cherry Blossom Petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="animate-petal absolute top-0 h-2.5 w-2 rounded-full bg-gradient-to-br from-pink-200/75 to-purple-300/40"
            style={{
              left: `${12 + i * 11}%`,
              animationDuration: `${8 + (i % 3) * 2.5}s`,
              animationDelay: `${i * 0.7}s`,
            }}
          />
        ))}
      </div>

      {/* Moonlit Ground Horizon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-24 w-full opacity-80 sm:h-28"
      >
        <path
          d="M0 100 Q 420 55 720 92 T 1440 85 L 1440 160 L 0 160 Z"
          fill="#100926"
        />
      </svg>
      {/* Title */}
      <div className="relative z-10 text-center">
        <span className="mb-1.5 inline-block rounded-full border border-purple-200/20 bg-[#150f30]/75 px-3 py-1 text-[10px] tracking-[0.16em] text-amber-200/90 uppercase">
          Hearts Opened: {clicksCount} · 16 Total
        </span>
        <h2 className="font-fairytale text-2xl font-medium text-pink-100 sm:text-3xl md:text-4xl">
          {FAIRYTALE_CONFIG.tree.title}
        </h2>
        <p className="mt-1 text-xs text-purple-200/80 md:text-sm">
          {FAIRYTALE_CONFIG.tree.subtitle}
        </p>
      </div>

      {/* Giant Glowing Cherry Blossom Tree + Clickable Hearts */}
      <div className="relative mx-auto my-2 flex h-[230px] w-[290px] shrink-0 items-center justify-center sm:h-[300px] sm:w-[380px] md:h-[340px] md:w-[440px]">
        <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-pink-300/15 blur-3xl sm:h-72 sm:w-72" />

        <svg
          aria-hidden="true"
          viewBox="0 0 420 340"
          className="animate-sway pointer-events-none h-full w-full"
        >
          {/* Trunk & Branches */}
          <path
            d="M210 335 C206 270, 200 230, 210 180 C216 145, 250 115, 295 92 M208 200 C175 165, 130 140, 96 112 M210 175 C195 130, 175 95, 165 65 M215 160 C248 140, 285 135, 325 128"
            stroke="#3d245e"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          {/* Glowing Cherry Blossom Canopy */}
          <circle cx="210" cy="105" r="78" fill="rgba(246,168,215,0.22)" />
          <circle cx="135" cy="128" r="62" fill="rgba(199,166,255,0.2)" />
          <circle cx="285" cy="126" r="64" fill="rgba(246,168,215,0.24)" />
          <circle cx="170" cy="72" r="52" fill="rgba(255,212,235,0.22)" />
          <circle cx="255" cy="76" r="50" fill="rgba(199,166,255,0.22)" />
        </svg>

        {/* Clickable Floating Hearts */}
        {HEART_NODES.map((pos, idx) => {
          const isSelected = activeHeart === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleHeartClick(idx)}
              aria-label={`Appreciation heart ${idx + 1}`}
              style={{ left: pos.left, top: pos.top }}
              className="animate-float-slow absolute z-20 flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center p-2 transition-transform duration-300 active:scale-125 hover:scale-125 focus:outline-none"
            >
              <svg
                width={isSelected ? 34 : 26}
                height={isSelected ? 32 : 24}
                viewBox="0 0 28 26"
                fill="none"
                className="drop-shadow-[0_0_12px_rgba(246,168,215,0.85)]"
              >
                <path
                  d="M14 24C14 24 2 16 2 8.2C2 4.3 5 1.2 8.8 1.2C11.1 1.2 13 2.4 14 4.1C15 2.4 16.9 1.2 19.2 1.2C23 1.2 26 4.3 26 8.2C26 16 14 24 14 24Z"
                  fill={isSelected ? "#FFE9B8" : "#F6A8D7"}
                />
              </svg>
            </button>
          );
        })}
      </div>

      {/* Appreciation Message + Continue */}
      <div className="relative z-20 flex w-full max-w-xl flex-col items-center gap-4">
        <AnimatePresence mode="wait">
          {lastMsgIdx !== null && (
            <motion.div
              key={`${lastMsgIdx}-${clicksCount}`}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="w-full rounded-2xl border border-pink-200/25 bg-[#150e32]/85 px-6 py-4 text-center shadow-[0_0_32px_rgba(246,168,215,0.2)] backdrop-blur-md"
            >
              <p className="font-fairytale text-lg italic text-pink-50 md:text-xl">
                &ldquo;{FAIRYTALE_CONFIG.tree.heartMessages[lastMsgIdx]}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => {
            fairytaleAudio.playSparkleChime(2);
            onNext();
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-pink-200/35 bg-[#1c1340]/85 px-6 py-2.5 text-xs font-medium tracking-wider text-pink-100 uppercase transition-all active:scale-95 hover:scale-105 hover:border-amber-200/75"
        >
          <span>Continue to Moonlight</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
