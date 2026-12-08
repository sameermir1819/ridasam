import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCE_CONFIG } from "../../config/experience";
import { Card3DShell } from "../Card3DShell";

export function Card07FinalSurprise() {
  const [unwrapped, setUnwrapped] = useState(false);
  const cfg = EXPERIENCE_CONFIG.card07FinalSurprise;

  return (
    <Card3DShell>
      <div
        onClick={() => setUnwrapped(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setUnwrapped(true);
          }
        }}
        aria-label={unwrapped ? "Gift unwrapped" : "Unwrap final surprise gift box"}
        className="relative w-full cursor-pointer overflow-hidden rounded-3xl border border-[#D4AF65]/45 bg-gradient-to-b from-[#1a080d] via-[#120609] to-[#080607] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.94)]"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-medium tracking-[0.24em] text-[#D4AF65] uppercase">
            {cfg.label}
          </span>
          <span className="font-romantic text-sm italic text-[#F4DDB0]/75">
            {cfg.title}
          </span>
        </div>

        {/* 3D Gift Box with Golden Ribbon */}
        <div className="relative mx-auto my-4 flex h-44 flex-col items-center justify-center">
          {/* Particle Burst on Unwrap */}
          <AnimatePresence>
            {unwrapped && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {Array.from({ length: 14 }).map((_, i) => {
                  const angle = (i / 14) * Math.PI * 2;
                  const dist = 75 + (i % 3) * 28;
                  return (
                    <motion.span
                      key={i}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                      animate={{
                        x: Math.cos(angle) * dist,
                        y: Math.sin(angle) * dist - 20,
                        opacity: 0,
                        scale: 0,
                      }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                      className={`absolute h-2 w-2 rounded-full ${
                        i % 2 === 0 ? "bg-[#D4AF65]" : "bg-[#A10D25]"
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </AnimatePresence>

          <svg width="144" height="134" viewBox="0 0 144 134" fill="none">
            {/* Gift Box Lid */}
            <motion.g
              animate={
                unwrapped
                  ? { y: -22, rotate: -14, x: -8 }
                  : { y: [0, -3, 0], rotate: 0 }
              }
              transition={
                unwrapped
                  ? { type: "spring", stiffness: 150, damping: 14 }
                  : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
              }
              style={{ transformOrigin: "24px 50px" }}
            >
              <rect
                x="18"
                y="34"
                width="108"
                height="22"
                rx="6"
                fill="#400510"
                stroke="#D4AF65"
                strokeWidth="1.5"
              />
              <rect x="63" y="34" width="18" height="22" fill="#D4AF65" />
              <path
                d="M72 34 C62 16, 40 20, 48 34 M72 34 C82 16, 104 20, 96 34"
                stroke="#F4DDB0"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Gift Box Base */}
            <rect
              x="24"
              y="56"
              width="96"
              height="68"
              rx="8"
              fill="#22040a"
              stroke="#D4AF65"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <rect x="63" y="56" width="18" height="68" fill="#D4AF65" fillOpacity="0.9" />
          </svg>
        </div>

        <AnimatePresence mode="wait">
          {!unwrapped ? (
            <motion.p
              key="closed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-xs tracking-[0.2em] text-[#D4AF65] uppercase"
            >
              {cfg.closedPrompt}
            </motion.p>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="font-display text-metallic-gold text-2xl font-semibold sm:text-3xl">
                {cfg.finalMessage}
              </h2>
              <p className="font-romantic mt-2 text-base italic text-[#F4DDB0]/85">
                {cfg.closingSubtext}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card3DShell>
  );
}
