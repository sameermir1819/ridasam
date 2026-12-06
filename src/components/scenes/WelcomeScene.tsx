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
  const haloRef = useRef<HTMLDivElement | null>(null);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (haloRef.current) {
        gsap.to(haloRef.current, {
          scale: 1.07,
          opacity: 0.85,
          duration: 3.2,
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
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden px-6 py-16 text-center"
    >
      {/* Glowing Crescent Moon */}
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

      {/* Atmospheric Enchanted Moon-Gate SVG Halo (Unboxed) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          ref={haloRef}
          className="h-72 w-72 rounded-full bg-gradient-to-b from-pink-300/18 via-purple-400/14 to-transparent blur-3xl sm:h-96 sm:w-96"
        />
        <svg
          viewBox="0 0 420 420"
          fill="none"
          className="absolute h-[330px] w-[330px] opacity-45 sm:h-[440px] sm:w-[440px]"
        >
          <circle
            cx="210"
            cy="210"
            r="176"
            stroke="url(#gateOuter)"
            strokeWidth="1.2"
            strokeDasharray="4 8"
          />
          <circle
            cx="210"
            cy="210"
            r="152"
            stroke="url(#gateInner)"
            strokeWidth="1"
          />
          <defs>
            <linearGradient id="gateOuter" x1="210" y1="34" x2="210" y2="386" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFE9B8" stopOpacity="0.9" />
              <stop offset="0.5" stopColor="#F6A8D7" stopOpacity="0.45" />
              <stop offset="1" stopColor="#C7A6FF" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="gateInner" x1="210" y1="58" x2="210" y2="362" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F6A8D7" stopOpacity="0.55" />
              <stop offset="1" stopColor="#8F6FE8" stopOpacity="0.08" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Misty Horizon Silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-28 w-full opacity-75 sm:h-36"
      >
        <path
          d="M0 150 Q 320 75 680 135 T 1440 110 L 1440 220 L 0 220 Z"
          fill="#100a26"
        />
        <path
          d="M0 185 Q 420 120 860 170 T 1440 150 L 1440 220 L 0 220 Z"
          fill="#090617"
        />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-[#181038]/65 px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] text-amber-200/90 uppercase sm:text-[11px]"
        >
          {FAIRYTALE_CONFIG.dedicationBadge}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-fairytale mx-auto mb-5 max-w-md text-lg italic leading-relaxed text-purple-100/95 sm:text-xl md:text-2xl"
        >
          &ldquo;{FAIRYTALE_CONFIG.welcomeWhisper}&rdquo;
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94, letterSpacing: "0.26em" }}
          animate={{ opacity: 1, scale: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 0.65, delay: 0.22, ease: "easeOut" }}
          className="font-royal mb-9 bg-gradient-to-b from-[#fffaf0] via-[#f8bfe3] to-[#c7a6ff] bg-clip-text text-6xl font-semibold text-transparent drop-shadow-[0_0_36px_rgba(246,168,215,0.5)] sm:text-7xl md:text-8xl"
        >
          {FAIRYTALE_CONFIG.recipientName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
        >
          <button
            type="button"
            onClick={handleEnter}
            disabled={entering}
            className="group inline-flex min-h-[50px] items-center gap-3 rounded-full border border-amber-200/55 bg-gradient-to-r from-[#401d6e]/80 via-[#69225e]/75 to-[#2b1d5e]/80 px-9 py-3.5 text-xs font-medium tracking-[0.22em] text-amber-50 uppercase shadow-[0_0_40px_rgba(246,168,215,0.32)] transition-all duration-300 active:scale-95 hover:scale-105 hover:border-amber-200/90 hover:shadow-[0_0_55px_rgba(255,233,184,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 sm:text-sm"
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
