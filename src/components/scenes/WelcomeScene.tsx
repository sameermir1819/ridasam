"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { FAIRYTALE_CONFIG } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";

interface WelcomeSceneProps {
  onEnter: () => void;
}

export function WelcomeScene({ onEnter }: WelcomeSceneProps) {
  const portalRef = useRef<HTMLDivElement | null>(null);
  const doorGlowRef = useRef<HTMLDivElement | null>(null);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (doorGlowRef.current) {
        gsap.to(doorGlowRef.current, {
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
        scale: 1.12,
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
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Glowing Crescent Moon */}
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="animate-float-slow pointer-events-none absolute right-[10%] top-[10%] md:right-[16%] md:top-[12%]"
      >
        <div className="relative">
          <div className="absolute -inset-6 rounded-full bg-amber-200/20 blur-2xl" />
          <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
            <path
              d="M54 12C35.8 13.7 22 29.2 22 47.8C22 67.5 38 82 57.6 82C64.2 82 70.5 80 75.8 76.5C61.6 75.8 50.4 64.2 50.4 49.9C50.4 35.6 61.6 24 75.8 23.3C69.8 16.3 62.4 12.6 54 12Z"
              fill="url(#welcomeMoon)"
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

      {/* Mysterious Glowing Enchanted Archway / Door */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 opacity-55"
      >
        <div
          ref={doorGlowRef}
          className="absolute inset-x-12 bottom-0 top-12 rounded-t-full bg-gradient-to-t from-pink-300/25 via-purple-300/20 to-transparent blur-2xl"
        />
        <svg
          width="320"
          height="360"
          viewBox="0 0 320 360"
          fill="none"
          className="h-[46vh] w-auto md:h-[54vh]"
        >
          <path
            d="M45 360V170C45 92 96 36 160 36C224 36 275 92 275 170V360"
            stroke="url(#archStroke)"
            strokeWidth="2.5"
          />
          <path
            d="M72 360V175C72 112 111 66 160 66C209 66 248 112 248 175V360"
            stroke="url(#archInner)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <defs>
            <linearGradient id="archStroke" x1="160" y1="36" x2="160" y2="360" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFE9B8" stopOpacity="0.85" />
              <stop offset="1" stopColor="#C7A6FF" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="archInner" x1="160" y1="66" x2="160" y2="360" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F6A8D7" stopOpacity="0.7" />
              <stop offset="1" stopColor="#8F6FE8" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-2xl px-2">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-200/30 bg-[#181038]/70 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-amber-200/90 uppercase"
        >
          {FAIRYTALE_CONFIG.dedicationBadge}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-fairytale mx-auto mb-5 max-w-xl text-lg italic leading-relaxed text-purple-100/90 sm:text-xl md:text-2xl"
        >
          &ldquo;{FAIRYTALE_CONFIG.welcomeWhisper}&rdquo;
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94, letterSpacing: "0.24em" }}
          animate={{ opacity: 1, scale: 1, letterSpacing: "0.18em" }}
          transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
          className="font-royal mb-10 bg-gradient-to-b from-[#fff8eb] via-[#f8bfe3] to-[#c7a6ff] bg-clip-text text-6xl font-semibold text-transparent drop-shadow-[0_0_32px_rgba(246,168,215,0.45)] sm:text-7xl md:text-8xl"
        >
          {FAIRYTALE_CONFIG.recipientName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
        >
          <button
            type="button"
            onClick={handleEnter}
            disabled={entering}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-amber-200/45 bg-gradient-to-r from-purple-900/60 via-pink-900/50 to-indigo-900/60 px-9 py-4 text-sm font-medium tracking-[0.2em] text-amber-50 uppercase shadow-[0_0_40px_rgba(246,168,215,0.28)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-amber-200/80 hover:shadow-[0_0_55px_rgba(255,233,184,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
          >
            <span className="relative z-10">{FAIRYTALE_CONFIG.enterButtonLabel}</span>
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
