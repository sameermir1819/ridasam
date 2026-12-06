"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { FAIRYTALE_CONFIG } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";

interface GiftSceneProps {
  onNext: () => void;
}

export function GiftScene({ onNext }: GiftSceneProps) {
  const [opened, setOpened] = useState(false);
  const [extraIdx, setExtraIdx] = useState<number | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  const handleOpenGift = () => {
    if (!opened) {
      setOpened(true);
      setBurstKey((k) => k + 1);
      fairytaleAudio.playSparkleChime(3);
    }
  };

  const handleAnotherSurprise = () => {
    fairytaleAudio.playSparkleChime(5);
    setBurstKey((k) => k + 1);
    setExtraIdx((prev) =>
      prev === null
        ? 0
        : (prev + 1) % FAIRYTALE_CONFIG.gift.extraSurprises.length
    );
  };

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden px-4 pb-20 pt-14 text-center sm:px-6">
      <motion.h2
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-fairytale mb-2 text-2xl font-medium text-pink-100 sm:text-3xl md:text-4xl"
      >
        {FAIRYTALE_CONFIG.gift.title}
      </motion.h2>

      <p className="mb-6 max-w-md text-xs text-purple-200/80 md:text-sm">
        {opened
          ? "A little piece of magic, unwrapped just for you."
          : FAIRYTALE_CONFIG.gift.closedPrompt}
      </p>

      {/* Interactive Gift Box + Floating Heart + Particle Burst */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Particle Burst */}
        <AnimatePresence>
          {opened && (
            <div
              key={burstKey}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = (i / 16) * Math.PI * 2;
                const dist = 90 + (i % 3) * 35;
                return (
                  <motion.span
                    key={i}
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * dist,
                      y: Math.sin(angle) * dist - 30,
                      scale: 0,
                      opacity: 0,
                    }}
                    transition={{ duration: 1.15, ease: "easeOut" }}
                    className={`absolute h-2.5 w-2.5 rounded-full ${
                      i % 2 === 0
                        ? "bg-amber-200 shadow-[0_0_12px_#ffe9b8]"
                        : "bg-pink-300 shadow-[0_0_12px_#f6a8d7]"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </AnimatePresence>

        {/* Floating Heart Rising When Opened */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.4 }}
              animate={{ opacity: 1, y: -18, scale: [0.95, 1.08, 0.98] }}
              transition={{
                opacity: { duration: 0.6 },
                y: { duration: 0.8, ease: "easeOut" },
                scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="mb-2"
            >
              <svg width="68" height="62" viewBox="0 0 68 62" fill="none">
                <path
                  d="M34 57C34 57 6 39 6 19.5C6 10.4 13.2 3 22 3C27.4 3 31.8 5.7 34 9.6C36.2 5.7 40.6 3 46 3C54.8 3 62 10.4 62 19.5C62 39 34 57 34 57Z"
                  fill="url(#giftHeart)"
                />
                <defs>
                  <linearGradient id="giftHeart" x1="6" y1="3" x2="62" y2="57" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#F6A8D7" />
                    <stop offset="1" stopColor="#FFE9B8" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ornate Gift Box */}
        <button
          type="button"
          onClick={handleOpenGift}
          aria-label={opened ? "Magical gift opened" : "Open magical gift box"}
          className="group relative cursor-pointer focus:outline-none"
        >
          <div className="absolute -inset-6 rounded-full bg-pink-300/15 blur-2xl transition-all group-hover:bg-amber-200/25" />
          <svg viewBox="0 0 160 150" fill="none" className="h-32 w-36 sm:h-40 sm:w-44">
            {/* Lid */}
            <motion.g
              animate={
                opened
                  ? { y: -26, rotate: -14, x: -10 }
                  : { y: [0, -3, 0], rotate: 0 }
              }
              transition={
                opened
                  ? { type: "spring", stiffness: 160, damping: 14 }
                  : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
              }
              style={{ transformOrigin: "30px 55px" }}
            >
              <rect
                x="22"
                y="38"
                width="116"
                height="24"
                rx="8"
                fill="#442573"
                stroke="#FFE9B8"
                strokeWidth="2"
              />
              <rect x="70" y="38" width="20" height="24" fill="#F6A8D7" />
              <path
                d="M80 38 C68 18, 44 22, 54 38 M80 38 C92 18, 116 22, 106 38"
                stroke="#FFE9B8"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </motion.g>

            {/* Base */}
            <rect
              x="28"
              y="62"
              width="104"
              height="74"
              rx="10"
              fill="#2c1752"
              stroke="#C7A6FF"
              strokeWidth="2"
            />
            <rect x="70" y="62" width="20" height="74" fill="#F6A8D7" fillOpacity="0.85" />
          </svg>
        </button>
      </div>

      {/* Revealed Appreciation Message */}
      <AnimatePresence mode="wait">
        {opened && (
          <motion.div
            key={extraIdx === null ? "main" : `extra-${extraIdx}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
            className="mt-6 max-w-lg rounded-2xl border border-pink-200/25 bg-[#150e30]/75 px-6 py-4 backdrop-blur-md"
          >
            <p className="font-fairytale text-lg italic leading-relaxed text-pink-50 md:text-xl">
              {extraIdx === null
                ? FAIRYTALE_CONFIG.gift.appreciationMessage
                : FAIRYTALE_CONFIG.gift.extraSurprises[extraIdx]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={handleAnotherSurprise}
            className="inline-flex items-center gap-2 rounded-full border border-amber-200/45 bg-purple-900/55 px-5 py-2.5 text-xs font-medium tracking-wider text-amber-100 uppercase transition-all hover:scale-105 hover:border-amber-200"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Discover Another Surprise</span>
          </button>

          <button
            type="button"
            onClick={() => {
              fairytaleAudio.playSparkleChime(2);
              onNext();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-pink-200/40 bg-pink-500/20 px-5 py-2.5 text-xs font-medium tracking-wider text-pink-100 uppercase transition-all hover:scale-105 hover:bg-pink-500/30"
          >
            <span>Tree of Little Things</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </section>
  );
}
