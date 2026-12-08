import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { EXPERIENCE_CONFIG } from "../../config/experience";
import { Card3DShell } from "../Card3DShell";

export function Card05LittleMemories() {
  const [idx, setIdx] = useState(0);
  const cfg = EXPERIENCE_CONFIG.card05Memories;
  const frames = cfg.frames;
  const current = frames[idx];

  const step = (delta: number) => {
    setIdx((prev) => (prev + delta + frames.length) % frames.length);
  };

  return (
    <Card3DShell>
      <div className="obsidian-textured relative w-full overflow-hidden rounded-3xl border border-[#D4AF65]/35 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.92)]">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-medium tracking-[0.24em] text-[#D4AF65] uppercase">
            {cfg.label}
          </span>
          <span className="font-romantic text-sm italic text-[#F4DDB0]/75">
            {cfg.title}
          </span>
        </div>

        {/* Swipeable Photo Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-[#D4AF65]/40 bg-[#080607] p-2.5 shadow-[inset_0_0_24px_rgba(0,0,0,0.85)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -40) step(1);
                else if (info.offset.x > 40) step(-1);
              }}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.32 }}
              className="flex h-48 cursor-grab flex-col items-center justify-center rounded-xl border border-[#D4AF65]/20 bg-gradient-to-br from-[#1b080d] via-[#0d080a] to-[#17110a] px-4 text-center active:cursor-grabbing"
            >
              {current.imageUrl ? (
                <img
                  src={current.imageUrl}
                  alt={current.caption}
                  className="h-full w-full rounded-lg object-cover"
                />
              ) : (
                <>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF65]/40 bg-[#400510]/55 text-[#D4AF65]">
                    <ImageIcon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] tracking-[0.22em] text-[#D4AF65]/80 uppercase">
                    {current.date}
                  </span>
                  <p className="font-romantic mt-1.5 text-xl italic text-[#F4DDB0]">
                    {current.caption}
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Gallery Controls */}
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous memory frame"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF65]/35 bg-[#120b0d] text-[#D4AF65] transition-colors hover:border-[#D4AF65]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <p className="text-[11px] text-[#F4DDB0]/65">
            {idx + 1} / {frames.length} · {cfg.subtitle}
          </p>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next memory frame"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF65]/35 bg-[#120b0d] text-[#D4AF65] transition-colors hover:border-[#D4AF65]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Card3DShell>
  );
}
