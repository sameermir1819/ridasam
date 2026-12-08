import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCE_CONFIG } from "../../config/experience";
import { Card3DShell } from "../Card3DShell";

export function Card01LoveLetter() {
  const [opened, setOpened] = useState(false);
  const cfg = EXPERIENCE_CONFIG.card01LoveLetter;

  return (
    <Card3DShell>
      <div
        onClick={() => setOpened((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpened((prev) => !prev);
          }
        }}
        aria-label={opened ? "Close love letter" : "Open love letter envelope"}
        className="obsidian-textured relative w-full cursor-pointer overflow-hidden rounded-3xl border border-[#D4AF65]/30 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.9)]"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[10px] font-medium tracking-[0.24em] text-[#D4AF65]/80 uppercase">
            {cfg.label}
          </span>
          <span className="font-romantic text-sm italic text-[#F4DDB0]/75">
            {cfg.title}
          </span>
        </div>

        {/* 3D Textured Black Envelope */}
        <div className="perspective-1600 relative mx-auto my-2 min-h-[250px] w-full">
          {/* Envelope Body */}
          <div className="relative flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-[#D4AF65]/25 bg-[#120d0f] p-5 shadow-[inset_0_0_32px_rgba(0,0,0,0.85)]">
            {/* 3D Top Flap */}
            <motion.div
              animate={{ rotateX: opened ? 165 : 0, opacity: opened ? 0.25 : 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "top center" }}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 rounded-t-2xl border-b border-[#D4AF65]/30 bg-gradient-to-b from-[#1a1316] to-[#0f0b0d]"
            />

            <AnimatePresence mode="wait">
              {!opened ? (
                <motion.div
                  key="sealed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative z-30 flex flex-col items-center pt-10"
                >
                  {/* Metallic Gold Wax Seal */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#F4DDB0] via-[#D4AF65] to-[#8F6B28] text-xl font-semibold text-[#080607] shadow-[0_10px_25px_rgba(0,0,0,0.8),inset_0_2px_4px_rgba(255,255,255,0.6)]">
                    <span className="font-display">{cfg.sealText}</span>
                  </div>
                  <p className="mt-4 text-[11px] tracking-[0.2em] text-[#D4AF65] uppercase">
                    {cfg.prompt}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="letter"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  className="relative z-10 text-left"
                >
                  <p className="font-script mb-2 text-2xl text-[#D4AF65]">
                    {cfg.salutation}
                  </p>
                  <p className="font-romantic text-lg italic leading-relaxed text-[#F4DDB0]">
                    {cfg.letterBody}
                  </p>
                  <p className="font-script mt-4 text-right text-2xl text-[#D4AF65]">
                    {cfg.signature}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Card3DShell>
  );
}
