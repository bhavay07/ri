import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteContent";

export const SurpriseToast: React.FC = () => {
  const [noteIndex, setNoteIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const firstTimer = window.setTimeout(() => {
      setVisible(true);
    }, 12000);

    const interval = window.setInterval(() => {
      setNoteIndex((i) => (i + 1) % SITE_CONFIG.surpriseNotes.length);
      setVisible(true);
    }, 28000);

    return () => {
      window.clearTimeout(firstTimer);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const hideTimer = window.setTimeout(() => setVisible(false), 7500);
    return () => window.clearTimeout(hideTimer);
  }, [visible, noteIndex]);

  return (
    <div className="pointer-events-none fixed bottom-5 left-4 z-40 max-w-xs sm:left-6">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="pointer-events-auto flex items-start gap-2.5 rounded-3xl border border-[#F8BBD0] bg-[#FFF9F5]/95 p-3.5 text-xs font-medium text-[#563B50] shadow-romantic-lg backdrop-blur-xl sm:text-sm dark:border-[#8c4368] dark:bg-[#2b1525]/95 dark:text-[#FFE7F1]"
          >
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#d95384]" />
            <p className="flex-1 leading-snug">
              {SITE_CONFIG.surpriseNotes[noteIndex]}
            </p>
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Dismiss cute note"
              className="rounded-full p-0.5 text-[#563B50]/60 transition hover:bg-[#FFD6E7]/60 hover:text-[#563B50] dark:text-[#FFD6E7]/60"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
