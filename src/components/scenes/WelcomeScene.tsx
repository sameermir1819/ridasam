"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import { FAIRYTALE_CONFIG } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";

interface WelcomeSceneProps {
  onEnter: () => void;
}

export function WelcomeScene({ onEnter }: WelcomeSceneProps) {
  const portalRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (auraRef.current) {
        gsap.to(auraRef.current, {
          scale: 1.08,
          opacity: 0.9,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);
    fairytaleAudio.playSparkleChime(2);

    if (portalRef.current) {
      gsap.to(portalRef.current, {
        scale: 1.08,
        opacity: 0,
        duration: 0.45,
        ease: "power2.out",
        onComplete: onEnter,
      });
    } else {
      onEnter();
    }
  };

  return (
    <section
      ref={portalRef}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden px-5 py-16 text-center"
    >
      {/* Glowing Crescent Moon (Top-Left, clear of top-right Sound button) */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="animate-float-slow pointer-events-none absolute left-[7%] top-[7%] sm:left-[12%] sm:top-[10%]"
      >
        <div className="relative">
          <div className="absolute -inset-4 rounded-full bg-amber-200/20 blur-xl" />
          <svg
            viewBox="0 0 88 88"
            fill="none"
            className="h-14 w-14 sm:h-20 sm:w-20"
          >
            <path
              d="M54 12C35.8 13.7 22 29.2 22 47.8C22 67.5 38 82 57.6 82C64.2 82 70.5 80 75.8 76.5C61.6 75.8 50.4 64.2 50.4 49.9C50.4 35.6 61.6 24 75.8 23.3C69.8 16.3 62.4 12.6 54 12Z"
              fill="url(#welcomeMoon)"
            />
            <path
              d="M72 18L73.6 22.4L78 24L73.6 25.6L72 30L70.4 25.6L66 24L70.4 22.4L72 18Z"
              fill="#FFE9B8"
            />
            <defs>
              <linearGradient
                id="welcomeMoon"
                x1="22"
                y1="12"
                x2="76"
                y2="82"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#FFF2CE" />
                <stop offset="1" stopColor="#F5B3DC" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </motion.div>

      {/* Ornate Fairytale Archway Framing the Centerpiece */}
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center rounded-t-[200px] rounded-b-3xl border border-amber-200/25 bg-gradient-to-b from-[#1e1342]/65 via-[#130b2b]/55 to-[#0b071c]/70 px-6 pb-10 pt-12 shadow-[0_0_70px_rgba(199,166,255,0.16)] sm:px-10 sm:pb-12 sm:pt-16">
        <div
          ref={auraRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-8 h-48 rounded-full bg-gradient-to-b from-pink-300/20 via-purple-400/10 to-transparent blur-2xl"
        />

        {/* Top Crown Star */}
        <svg
          aria-hidden="true"
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          className="mb-4 opacity-90"
        >
          <path
            d="M14 2L16.8 10.2L25 13L16.8 15.8L14 24L11.2 15.8L3 13L11.2 10.2L14 2Z"
            fill="#FFE9B8"
          />
        </svg>

        {/* Dedication Badge */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-200/30 bg-[#1a113b]/80 px-4 py-1.5 text-[10px] font-medium tracking-[0.18em] text-amber-200/95 uppercase sm:text-[11px]"
        >
          {FAIRYTALE_CONFIG.dedicationBadge}
        </motion.div>

        {/* Fairytale Whisper */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-fairytale relative z-10 mx-auto mb-5 max-w-md text-lg italic leading-relaxed text-purple-100/95 sm:text-xl md:text-2xl"
        >
          &ldquo;{FAIRYTALE_CONFIG.welcomeWhisper}&rdquo;
        </motion.p>

        {/* Luminous RIDA Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.94, letterSpacing: "0.24em" }}
          animate={{ opacity: 1, scale: 1, letterSpacing: "0.18em" }}
          transition={{ duration: 0.65, delay: 0.25, ease: "easeOut" }}
          className="font-royal relative z-10 mb-8 bg-gradient-to-b from-[#fff8eb] via-[#f8bfe3] to-[#c7a6ff] bg-clip-text text-5xl font-semibold text-transparent drop-shadow-[0_0_28px_rgba(246,168,215,0.45)] sm:text-7xl"
        >
          {FAIRYTALE_CONFIG.recipientName}
        </motion.h1>

        {/* Enter Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.45 }}
          className="relative z-10"
        >
          <button
            type="button"
            onClick={handleEnter}
            disabled={entering}
            className="group inline-flex min-h-[48px] items-center gap-3 rounded-full border border-amber-200/55 bg-gradient-to-r from-purple-900/75 via-pink-900/65 to-indigo-900/75 px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-amber-50 uppercase shadow-[0_0_35px_rgba(246,168,215,0.3)] transition-all duration-300 active:scale-95 hover:scale-105 hover:border-amber-200/85 hover:shadow-[0_0_50px_rgba(255,233,184,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 sm:text-sm"
          >
            <Sparkles className="h-4 w-4 text-amber-200" />
            <span>{FAIRYTALE_CONFIG.enterButtonLabel}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
