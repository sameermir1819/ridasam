"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { FAIRYTALE_CONFIG } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";

interface GardenSceneProps {
  onNext: () => void;
}

interface SparkDot {
  id: number;
  x: number;
  y: number;
}

export function GardenScene({ onNext }: GardenSceneProps) {
  const [activeMessage, setActiveMessage] = useState<{
    kind: string;
    text: string;
  } | null>(null);
  const [bloomedFlowers, setBloomedFlowers] = useState<number[]>([]);
  const [discoveredKeys, setDiscoveredKeys] = useState<string[]>([]);
  const [sparkDots, setSparkDots] = useState<SparkDot[]>([]);
  const [fireflyBurstId, setFireflyBurstId] = useState<number | null>(null);
  const [stoneLit, setStoneLit] = useState(false);

  const butterfly1Ref = useRef<HTMLButtonElement | null>(null);
  const butterfly2Ref = useRef<HTMLButtonElement | null>(null);
  const sparkIdRef = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (butterfly1Ref.current) {
        gsap.to(butterfly1Ref.current, {
          y: -14,
          x: 12,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (butterfly2Ref.current) {
        gsap.to(butterfly2Ref.current, {
          y: 12,
          x: -14,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const reveal = (key: string, kind: string, text: string, pitch = 0) => {
    fairytaleAudio.playSparkleChime(pitch);
    setActiveMessage({ kind, text });
    setDiscoveredKeys((prev) => (prev.includes(key) ? prev : [...prev, key]));
  };

  const handleFlowerClick = (idx: number) => {
    if (!bloomedFlowers.includes(idx)) {
      setBloomedFlowers((prev) => [...prev, idx]);
    }
    const compliments = FAIRYTALE_CONFIG.garden.flowerCompliments;
    reveal(`flower-${idx}`, "Enchanted Bloom", compliments[idx % compliments.length], idx);
  };

  const handleButterflyClick = (
    ref: React.RefObject<HTMLButtonElement | null>,
    idx: number
  ) => {
    fairytaleAudio.playSparkleChime(4);
    setActiveMessage({
      kind: "Moonlight Butterfly",
      text: "A trail of stardust follows its wings across the garden.",
    });
    setDiscoveredKeys((prev) =>
      prev.includes(`butterfly-${idx}`) ? prev : [...prev, `butterfly-${idx}`]
    );

    const el = ref.current;
    if (!el) return;

    const targetX = (idx === 0 ? 1 : -1) * (80 + Math.random() * 90);
    const targetY = -50 - Math.random() * 60;

    const rect = el.getBoundingClientRect();
    const newSparks: SparkDot[] = Array.from({ length: 7 }, (_, i) => ({
      id: ++sparkIdRef.current,
      x: rect.left + rect.width / 2 + (i - 3) * 14,
      y: rect.top + rect.height / 2 + (Math.random() - 0.5) * 24,
    }));
    setSparkDots((prev) => [...prev.slice(-14), ...newSparks]);

    gsap
      .timeline()
      .to(el, {
        x: targetX,
        y: targetY,
        rotation: idx === 0 ? 18 : -18,
        duration: 1.1,
        ease: "power2.out",
      })
      .to(el, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 1.4,
        ease: "sine.inOut",
      });
  };

  const handleFireflyClick = (idx: number) => {
    setFireflyBurstId(idx);
    window.setTimeout(() => setFireflyBurstId(null), 900);
    const secrets = FAIRYTALE_CONFIG.garden.fireflySecrets;
    reveal(`firefly-${idx}`, "Firefly Secret", secrets[idx % secrets.length], 3);
  };

  const handleStarClick = (idx: number) => {
    const wishes = FAIRYTALE_CONFIG.garden.starWishes;
    reveal(`star-${idx}`, "Starlight Wish", wishes[idx % wishes.length], 5);
  };

  const handleStoneClick = () => {
    setStoneLit(true);
    reveal("stone", "Ancient Rune Stone", FAIRYTALE_CONFIG.garden.stoneSurprise, 1);
  };

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-hidden px-4 pb-20 pt-14 sm:px-6 md:px-10 md:pt-16">
      {/* Enchanted Rolling Garden Horizon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-28 w-full opacity-85 sm:h-36"
      >
        <path
          d="M0 120 Q 360 60 720 115 T 1440 95 L 1440 200 L 0 200 Z"
          fill="#120b2c"
        />
        <path
          d="M0 160 Q 480 110 960 155 T 1440 135 L 1440 200 L 0 200 Z"
          fill="#0a071a"
        />
      </svg>

      {/* Falling Petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="animate-petal absolute top-0 h-3 w-2 rounded-full bg-gradient-to-br from-pink-200/70 to-purple-300/40"
            style={{
              left: `${8 + i * 9}%`,
              animationDuration: `${9 + (i % 4) * 2.5}s`,
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>

      {/* Sparkle Trails from Butterflies */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20">
        <AnimatePresence>
          {sparkDots.map((dot) => (
            <motion.span
              key={dot.id}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 0.2, y: -18 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1 }}
              className="absolute h-2 w-2 rounded-full bg-amber-200 shadow-[0_0_12px_#ffe9b8]"
              style={{ left: dot.x, top: dot.y }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Scene Header */}
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <span className="mb-1.5 inline-block rounded-full border border-purple-200/20 bg-[#150f30]/75 px-3 py-1 text-[10px] tracking-[0.16em] text-amber-200/90 uppercase">
          {discoveredKeys.length >= 12
            ? "All 12 Wonders Discovered ♥"
            : `Wonders Found: ${discoveredKeys.length} / 12`}
        </span>
        <h2 className="font-fairytale text-2xl font-medium text-pink-100 sm:text-3xl md:text-4xl">
          {FAIRYTALE_CONFIG.garden.title}
        </h2>
        <p className="mt-1 text-xs text-purple-200/75 md:text-sm">
          {FAIRYTALE_CONFIG.garden.instruction}
        </p>
      </div>

      {/* Interactive Sky Stars */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl justify-around pt-2">
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleStarClick(idx)}
            aria-label={`Wishing star ${idx + 1}`}
            className="group relative p-3 transition-transform duration-300 hover:scale-125 focus:outline-none"
          >
            <span className="absolute inset-1 rounded-full bg-amber-200/20 blur-md transition-opacity group-hover:bg-amber-200/45" />
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path
                d="M13 1L15.8 9.2L24 12L15.8 14.8L13 23L10.2 14.8L2 12L10.2 9.2L13 1Z"
                fill="#FFE9B8"
              />
            </svg>
          </button>
        ))}
      </div>

      {/* Revealed Message Banner */}
      <div className="relative z-20 mx-auto my-2 flex min-h-[68px] w-full max-w-xl items-center justify-center px-1">
        <AnimatePresence mode="wait">
          {activeMessage && (
            <motion.div
              key={activeMessage.text}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="w-full rounded-2xl border border-pink-200/25 bg-[#150f30]/85 px-4 py-3 text-center shadow-[0_0_35px_rgba(199,166,255,0.2)] sm:px-6 sm:py-3.5"
            >
              <span className="block text-[10px] font-medium tracking-[0.18em] text-amber-200/90 uppercase sm:text-[11px]">
                {activeMessage.kind}
              </span>
              <p className="font-fairytale mt-1 text-base italic text-pink-50 sm:text-lg md:text-xl">
                {activeMessage.text}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Garden Floor: Butterflies, Fireflies, Flowers, Rune Stone */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-end gap-4 pb-2">
        {/* Interactive Butterflies (Floating mid-air) */}
        <button
          ref={butterfly1Ref}
          type="button"
          onClick={() => handleButterflyClick(butterfly1Ref, 0)}
          aria-label="Glowing butterfly 1"
          className="absolute left-[6%] top-[12%] z-20 flex min-h-[44px] min-w-[44px] items-center justify-center p-2 focus:outline-none sm:left-[16%] sm:top-[20%]"
        >
          <svg width="36" height="30" viewBox="0 0 42 36" fill="none" className="sm:h-9 sm:w-10">
            <g className="animate-wing">
              <path d="M21 18C14 6 2 8 4 19C6 27 16 25 21 18Z" fill="#F6A8D7" fillOpacity="0.9" />
              <path d="M21 18C28 6 40 8 38 19C36 27 26 25 21 18Z" fill="#C7A6FF" fillOpacity="0.9" />
              <path d="M21 20C15 22 10 31 15 33C19 34 21 26 21 20Z" fill="#FFE9B8" fillOpacity="0.85" />
              <path d="M21 20C27 22 32 31 27 33C23 34 21 26 21 20Z" fill="#FFE9B8" fillOpacity="0.85" />
            </g>
            <line x1="21" y1="12" x2="21" y2="28" stroke="#FFF6FF" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <button
          ref={butterfly2Ref}
          type="button"
          onClick={() => handleButterflyClick(butterfly2Ref, 1)}
          aria-label="Glowing butterfly 2"
          className="absolute right-[6%] top-[10%] z-20 flex min-h-[44px] min-w-[44px] items-center justify-center p-2 focus:outline-none sm:right-[16%] sm:top-[18%]"
        >
          <svg width="34" height="28" viewBox="0 0 42 36" fill="none" className="sm:h-8 sm:w-9">
            <g className="animate-wing">
              <path d="M21 18C14 6 2 8 4 19C6 27 16 25 21 18Z" fill="#C7A6FF" fillOpacity="0.9" />
              <path d="M21 18C28 6 40 8 38 19C36 27 26 25 21 18Z" fill="#F6A8D7" fillOpacity="0.9" />
            </g>
            <line x1="21" y1="12" x2="21" y2="27" stroke="#FFF6FF" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        {/* Interactive Fireflies */}
        {[
          { left: "14%", top: "48%" },
          { left: "50%", top: "36%" },
          { left: "86%", top: "46%" },
        ].map((pos, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleFireflyClick(idx)}
            aria-label={`Magical firefly ${idx + 1}`}
            style={{ left: pos.left, top: pos.top }}
            className="animate-float-slow absolute z-20 flex min-h-[44px] min-w-[44px] -translate-x-1/2 items-center justify-center p-3 focus:outline-none"
          >
            <span
              className={`block h-3.5 w-3.5 rounded-full bg-amber-200 transition-transform duration-300 ${
                fireflyBurstId === idx
                  ? "scale-[2.4] shadow-[0_0_28px_#ffe9b8]"
                  : "shadow-[0_0_16px_#ffe9b8]"
              }`}
            />
          </button>
        ))}

        {/* Flowers + Rune Stone Row (Always fits 320px+ phones) */}
        <div className="flex w-full items-end justify-center gap-3 sm:gap-8">
          {[0, 1, 2].map((idx) => {
            const bloomed = bloomedFlowers.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleFlowerClick(idx)}
                aria-label={`Glowing flower ${idx + 1}`}
                className="group relative flex min-h-[44px] min-w-[44px] flex-col items-center p-1 focus:outline-none sm:p-2"
              >
                <span
                  className={`absolute top-2 h-11 w-11 rounded-full blur-xl transition-all duration-500 sm:h-14 sm:w-14 ${
                    bloomed ? "bg-pink-300/45 scale-125" : "bg-purple-300/20 group-hover:bg-pink-300/35"
                  }`}
                />
                <motion.svg
                  viewBox="0 0 66 88"
                  fill="none"
                  className="h-16 w-12 sm:h-22 sm:w-16"
                  animate={{ scale: bloomed ? 1.12 : 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14 }}
                >
                  <path
                    d="M33 86 C33 65, 31 54, 33 38"
                    stroke="#7259a8"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M33 66 C22 61, 18 52, 23 48 C28 50, 31 58, 33 66Z"
                    fill="#6e54a3"
                  />
                  <g style={{ transformOrigin: "33px 34px" }}>
                    <ellipse
                      cx="33"
                      cy="20"
                      rx={bloomed ? 10 : 7}
                      ry="15"
                      fill="#F6A8D7"
                      fillOpacity="0.9"
                    />
                    <ellipse
                      cx="21"
                      cy="28"
                      rx={bloomed ? 9 : 6}
                      ry="13"
                      transform="rotate(-38 21 28)"
                      fill="#C7A6FF"
                      fillOpacity="0.88"
                    />
                    <ellipse
                      cx="45"
                      cy="28"
                      rx={bloomed ? 9 : 6}
                      ry="13"
                      transform="rotate(38 45 28)"
                      fill="#C7A6FF"
                      fillOpacity="0.88"
                    />
                    <circle cx="33" cy="28" r="5.5" fill="#FFE9B8" />
                  </g>
                </motion.svg>
              </button>
            );
          })}

          {/* Glowing Rune Stone */}
          <button
            type="button"
            onClick={handleStoneClick}
            aria-label="Glowing rune stone"
            className="group relative flex min-h-[44px] min-w-[44px] flex-col items-center p-1 focus:outline-none sm:p-2"
          >
            <span
              className={`absolute inset-1 rounded-full blur-xl transition-all duration-500 ${
                stoneLit ? "bg-amber-200/45" : "bg-indigo-400/20 group-hover:bg-purple-300/35"
              }`}
            />
            <svg viewBox="0 0 64 58" fill="none" className="h-12 w-12 sm:h-14 sm:w-16">
              <path
                d="M12 52C8 36 16 14 32 10C48 14 56 36 52 52H12Z"
                fill="#221947"
                stroke={stoneLit ? "#FFE9B8" : "#8F76C9"}
                strokeWidth="2"
              />
              <path
                d="M32 20V42M24 28L32 22L40 28M26 36L32 42L38 36"
                stroke={stoneLit ? "#FFE9B8" : "#C7A6FF"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Next Scene CTA */}
        <button
          type="button"
          onClick={() => {
            fairytaleAudio.playSparkleChime(2);
            onNext();
          }}
          className="relative z-20 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-pink-200/35 bg-[#1b123d]/85 px-6 py-2.5 text-xs font-medium tracking-wider text-pink-100 uppercase transition-all active:scale-95 hover:scale-105 hover:border-amber-200/70"
        >
          <span>{discoveredKeys.length > 0 ? "Continue" : "Next Scene"}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
