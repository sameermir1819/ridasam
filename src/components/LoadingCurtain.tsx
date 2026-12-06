"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LoadingCurtainProps {
  visible: boolean;
}

export function LoadingCurtain({ visible }: LoadingCurtainProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070615]"
          aria-live="polite"
        >
          <motion.div
            animate={{ scale: [0.94, 1.06, 0.94], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="mb-5"
          >
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
              <path
                d="M39 10C26.5 11.2 17 21.8 17 34.5C17 47.9 27.9 58 41.3 58C45.9 58 50.2 56.6 53.8 54.2C44.1 53.8 36.4 45.8 36.4 36C36.4 26.2 44.1 18.2 53.8 17.8C49.7 13 44.7 10.4 39 10Z"
                fill="url(#moonLoad)"
              />
              <defs>
                <linearGradient id="moonLoad" x1="17" y1="10" x2="54" y2="58" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFE9B8" />
                  <stop offset="1" stopColor="#F6A8D7" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
          <p className="font-fairytale text-lg italic tracking-wide text-purple-200/80">
            Awakening the enchanted world...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
