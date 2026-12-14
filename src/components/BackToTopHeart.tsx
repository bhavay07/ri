import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ArrowUp } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export const BackToTopHeart: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <TooltipProvider delayDuration={180}>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 20 }}
            className="fixed bottom-5 right-4 z-40 sm:right-6"
          >
            <Tooltip>
              <TooltipTrigger asChild>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  aria-label="Back to top"
                  className="group relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/85 bg-gradient-to-br from-[#F4AFC4] to-[#F46C95] text-white shadow-romantic-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD6E7] dark:border-[#99476f]"
                >
                  <motion.span
                    animate={{ scale: [1, 1.4], opacity: [0.45, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#F46C95]"
                  />
                  <Heart className="h-6 w-6 fill-white/30 transition-transform group-hover:scale-110" />
                  <ArrowUp className="absolute h-3.5 w-3.5 stroke-[2.75]" />
                </motion.button>
              </TooltipTrigger>
              <TooltipContent>Back to top 💗</TooltipContent>
            </Tooltip>
          </motion.div>
        )}
      </AnimatePresence>
    </TooltipProvider>
  );
};
