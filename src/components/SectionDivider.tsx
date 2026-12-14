import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface SectionDividerProps {
  label?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ label }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5 }}
      className="mx-auto my-4 flex w-full max-w-4xl items-center gap-4 px-6 py-4"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        style={{ transformOrigin: "right center" }}
        className="h-px flex-1 bg-gradient-to-l from-[#F4AFC4]/85 via-[#F8BBD0]/45 to-transparent dark:from-[#99476f]/85"
      />

      <motion.div
        whileHover={{ scale: 1.06 }}
        transition={{ type: "spring", stiffness: 280, damping: 18 }}
        className="flex items-center gap-2 rounded-full border border-[#F8BBD0]/60 bg-white/75 px-4 py-1.5 text-xs font-medium text-[#563B50]/80 shadow-sm backdrop-blur-md dark:border-[#783c5c] dark:bg-[#2a1625]/80 dark:text-[#FFD6E7]"
      >
        <motion.span
          animate={{ scale: [1, 1.22, 1] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex"
        >
          <Heart className="h-3.5 w-3.5 fill-[#F4AFC4] text-[#F4AFC4]" />
        </motion.span>
        {label && <span className="font-handwritten text-base">{label}</span>}
        <motion.span
          animate={{ rotate: [0, 18, -18, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#b594eb]" />
        </motion.span>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        style={{ transformOrigin: "left center" }}
        className="h-px flex-1 bg-gradient-to-r from-[#F4AFC4]/85 via-[#F8BBD0]/45 to-transparent dark:from-[#99476f]/85"
      />
    </motion.div>
  );
};
