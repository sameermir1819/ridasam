"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FAIRYTALE_CONFIG } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";

interface LetterSceneProps {
  onNext: () => void;
}

export function LetterScene({ onNext }: LetterSceneProps) {
  const [opened, setOpened] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const fullText = FAIRYTALE_CONFIG.letter.body;

  useEffect(() => {
    if (!opened) return;
    if (typedCount >= fullText.length) return;

    const timer = window.setTimeout(() => {
      setTypedCount((c) => Math.min(fullText.length, c + 2));
    }, 26);

    return () => window.clearTimeout(timer);
  }, [opened, typedCount, fullText.length]);

  const handleOpenEnvelope = () => {
    if (opened) return;
    setOpened(true);
    fairytaleAudio.playSparkleChime(3);
  };

  const finishedTyping = typedCount >= fullText.length;

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden px-4 pb-20 pt-14 md:px-8">
      <h2 className="font-fairytale mb-2 text-center text-2xl font-medium text-pink-100 sm:text-3xl md:text-4xl">
        {FAIRYTALE_CONFIG.letter.title}
      </h2>

      {!opened ? (
        <div className="mt-4 flex flex-col items-center">
          <p className="mb-8 text-xs text-purple-200/80 md:text-sm">
            {FAIRYTALE_CONFIG.letter.envelopePrompt}
          </p>

          <button
            type="button"
            onClick={handleOpenEnvelope}
            aria-label="Open sealed letter for Rida"
            className="group relative cursor-pointer transition-transform duration-300 hover:scale-105 focus:outline-none"
          >
            <div className="absolute -inset-6 rounded-3xl bg-pink-300/20 blur-2xl transition-all group-hover:bg-amber-200/30" />
            <svg width="240" height="165" viewBox="0 0 240 165" fill="none">
              <rect
                x="8"
                y="14"
                width="224"
                height="140"
                rx="14"
                fill="#29174d"
                stroke="#FFE9B8"
                strokeWidth="2"
              />
              <path
                d="M12 18 L120 96 L228 18"
                stroke="#F6A8D7"
                strokeWidth="2"
                fill="rgba(246,168,215,0.12)"
              />
              <circle cx="120" cy="92" r="17" fill="#c94b7d" stroke="#FFE9B8" strokeWidth="1.5" />
              <path
                d="M120 99 C120 99 112 94 112 88.5 C112 86 114 84 116.5 84 C118 84 119.3 84.8 120 86 C120.7 84.8 122 84 123.5 84 C126 84 128 86 128 88.5 C128 94 120 99 120 99Z"
                fill="#FFF4EC"
              />
            </svg>
          </button>
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mt-4 flex w-full max-w-xl flex-col items-center"
          >
            <div className="relative max-h-[50dvh] w-full overflow-y-auto rounded-2xl border border-amber-300/60 bg-gradient-to-b from-[#fff9f3] to-[#fcebf4] p-6 text-left text-[#2d1636] shadow-[0_25px_75px_rgba(0,0,0,0.55),0_0_45px_rgba(246,168,215,0.2)] sm:p-8">
              <div className="pointer-events-none absolute inset-2 rounded-xl border border-amber-400/25" />
              <p className="font-fairytale relative z-10 whitespace-pre-line text-base leading-relaxed sm:text-lg md:text-xl">
                {fullText.slice(0, typedCount)}
                {!finishedTyping && (
                  <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-pink-500 align-middle" />
                )}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3">
              {!finishedTyping && (
                <button
                  type="button"
                  onClick={() => setTypedCount(fullText.length)}
                  className="rounded-full border border-purple-200/30 bg-[#1c1340]/75 px-4 py-2 text-xs text-purple-100 backdrop-blur-md hover:border-amber-200/60"
                >
                  Reveal Full Letter
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  fairytaleAudio.playSparkleChime(4);
                  onNext();
                }}
                className="inline-flex items-center gap-2 rounded-full border border-amber-200/50 bg-gradient-to-r from-purple-900/75 to-pink-900/75 px-6 py-2.5 text-xs font-medium tracking-wider text-amber-50 uppercase backdrop-blur-md transition-all hover:scale-105"
              >
                <span>Enter the Grand Finale</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
}
