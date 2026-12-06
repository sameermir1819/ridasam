"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import { FAIRYTALE_CONFIG } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";

interface MoonSceneProps {
  onNext: () => void;
}

export function MoonScene({ onNext }: MoonSceneProps) {
  const shootingStarRef = useRef<HTMLDivElement | null>(null);
  const [wishIdx, setWishIdx] = useState<number | null>(null);
  const [personalWish, setPersonalWish] = useState("");
  const [sentWishText, setSentWishText] = useState<string | null>(null);
  const [wishing, setWishing] = useState(false);

  const handleMakeWish = () => {
    if (wishing) return;
    setWishing(true);
    fairytaleAudio.playSparkleChime(4);

    if (shootingStarRef.current) {
      gsap.fromTo(
        shootingStarRef.current,
        { x: "-15vw", y: "5vh", opacity: 0, scale: 0.7 },
        {
          x: "95vw",
          y: "38vh",
          opacity: 1,
          scale: 1.1,
          duration: 1.35,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(shootingStarRef.current, {
              opacity: 0,
              duration: 0.3,
              onComplete: () => setWishing(false),
            });
          },
        }
      );
    } else {
      setWishing(false);
    }

    setSentWishText(personalWish.trim() || null);
    setWishIdx((prev) =>
      prev === null ? 0 : (prev + 1) % FAIRYTALE_CONFIG.moon.wishMessages.length
    );
  };

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-x-hidden px-4 pb-20 pt-14 text-center sm:px-6 md:pt-16">
      {/* Silver Moonlit Water Horizon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-24 w-full opacity-80 sm:h-32"
      >
        <path
          d="M0 95 Q 360 75 720 98 T 1440 88 L 1440 180 L 0 180 Z"
          fill="url(#moonLake)"
        />
        <defs>
          <linearGradient id="moonLake" x1="720" y1="80" x2="720" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#261b52" stopOpacity="0.65" />
            <stop offset="1" stopColor="#080616" />
          </linearGradient>
        </defs>
      </svg>

      {/* Shooting Star Streak */}
      <div
        ref={shootingStarRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-[14%] z-20 opacity-0"
      >
        <div className="relative flex items-center">
          <div className="h-[2px] w-36 bg-gradient-to-r from-transparent via-pink-200 to-amber-100 blur-[0.5px]" />
          <div className="h-3 w-3 rounded-full bg-amber-100 shadow-[0_0_20px_#ffe9b8,0_0_40px_#f6a8d7]" />
        </div>
      </div>

      {/* Moving Clouds */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          viewBox="0 0 360 110"
          className="animate-cloud absolute left-[4%] top-[18%] w-64 opacity-25 md:w-80"
        >
          <path
            d="M40 85 H310 C335 85 345 62 325 50 C318 28 286 22 266 36 C248 12 204 12 184 36 C160 20 120 26 108 50 C78 46 44 62 40 85 Z"
            fill="#d8c6ff"
          />
        </svg>
        <svg
          viewBox="0 0 360 110"
          className="animate-cloud absolute right-[4%] top-[32%] w-72 opacity-20 md:w-96"
          style={{ animationDelay: "-12s" }}
        >
          <path
            d="M40 85 H310 C335 85 345 62 325 50 C318 28 286 22 266 36 C248 12 204 12 184 36 C160 20 120 26 108 50 C78 46 44 62 40 85 Z"
            fill="#f6c6e7"
          />
        </svg>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <h2 className="font-fairytale text-3xl font-medium text-pink-100 md:text-4xl">
          {FAIRYTALE_CONFIG.moon.title}
        </h2>
        <p className="mt-1 text-xs text-purple-200/80 md:text-sm">
          {FAIRYTALE_CONFIG.moon.subtitle}
        </p>
      </div>

      {/* Large Glowing Full Moon */}
      <div className="relative z-10 my-auto flex flex-col items-center">
        <div className="animate-float-slow relative">
          <div className="absolute -inset-12 rounded-full bg-amber-100/20 blur-3xl" />
          <div className="absolute -inset-6 rounded-full bg-pink-200/15 blur-2xl" />
          <svg
            viewBox="0 0 180 180"
            fill="none"
            className="h-24 w-24 sm:h-36 sm:w-36 md:h-44 md:w-44"
          >
            <circle cx="90" cy="90" r="76" fill="url(#fullMoonGrad)" />
            <circle cx="64" cy="70" r="14" fill="rgba(180,145,210,0.16)" />
            <circle cx="116" cy="108" r="18" fill="rgba(180,145,210,0.14)" />
            <circle cx="102" cy="58" r="8" fill="rgba(180,145,210,0.14)" />
            <defs>
              <radialGradient id="fullMoonGrad" cx="0.38" cy="0.35" r="0.68">
                <stop offset="0%" stopColor="#FFFBF0" />
                <stop offset="65%" stopColor="#FFE9B8" />
                <stop offset="100%" stopColor="#EBC6F0" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Personal Wish Input (Mobile-Friendly) */}
        <div className="mt-6 flex w-full max-w-sm flex-col items-center gap-3">
          <input
            type="text"
            value={personalWish}
            onChange={(e) => setPersonalWish(e.target.value)}
            maxLength={90}
            placeholder="Whisper a wish to the night sky..."
            aria-label="Write your wish"
            className="w-full rounded-full border border-purple-200/25 bg-[#150e32]/80 px-5 py-3 text-center text-sm text-pink-50 placeholder:text-purple-200/50 focus:border-amber-200/70 focus:outline-none"
          />

          <button
            type="button"
            onClick={handleMakeWish}
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-amber-200/55 bg-gradient-to-r from-purple-900/70 via-pink-900/55 to-indigo-900/70 px-7 py-3 text-sm font-medium tracking-[0.16em] text-amber-50 uppercase shadow-[0_0_35px_rgba(255,233,184,0.28)] transition-all active:scale-95 hover:scale-105 hover:shadow-[0_0_50px_rgba(246,168,215,0.45)]"
          >
            <Sparkles className="h-4 w-4 text-amber-200" />
            <span>{FAIRYTALE_CONFIG.moon.buttonLabel}</span>
          </button>
        </div>

        {/* Revealed Wish */}
        <div className="mt-4 min-h-[84px] max-w-lg">
          <AnimatePresence mode="wait">
            {wishIdx !== null && (
              <motion.div
                key={`${wishIdx}-${sentWishText ?? ""}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-amber-200/25 bg-[#150e32]/85 px-5 py-3.5"
              >
                {sentWishText && (
                  <p className="mb-1 text-xs font-medium tracking-wide text-amber-200/90">
                    Your wish &ldquo;{sentWishText}&rdquo; is in the stars
                  </p>
                )}
                <p className="font-fairytale text-base italic text-amber-50 sm:text-lg md:text-xl">
                  {FAIRYTALE_CONFIG.moon.wishMessages[wishIdx]}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Continue */}
      <button
        type="button"
        onClick={() => {
          fairytaleAudio.playSparkleChime(2);
          onNext();
        }}
        className="relative z-20 inline-flex items-center gap-2 rounded-full border border-pink-200/35 bg-[#1b123d]/80 px-6 py-2.5 text-xs font-medium tracking-wider text-pink-100 uppercase backdrop-blur-md transition-all hover:scale-105 hover:border-amber-200/70"
      >
        <span>Open Your Letter</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}
