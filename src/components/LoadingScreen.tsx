import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteContent";

interface LoadingScreenProps {
  isVisible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#FFD6E7] via-[#FFF9F5] to-[#E6DDFB] px-6 text-center dark:from-[#36162b] dark:via-[#24121f] dark:to-[#2e1a3a]"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/85 shadow-romantic-lg dark:bg-[#3d1c32]"
          >
            <Heart className="h-10 w-10 fill-[#F46C95] text-[#F46C95]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-2xl font-semibold text-[#563B50] sm:text-3xl dark:text-[#FFE7F1]"
          >
            {SITE_CONFIG.loaderText}
          </motion.p>

          <div className="mt-4 flex items-center gap-2 text-sm text-[#b64875] dark:text-[#F8BBD0]">
            <Sparkles className="h-4 w-4 animate-spin" />
            <span className="font-handwritten text-xl">
              Wrapping hugs & bad jokes with love
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
