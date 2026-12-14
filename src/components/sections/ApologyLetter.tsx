import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, MailOpen, Sparkles } from "lucide-react";
import { LETTER_CONTENT } from "@/config/siteContent";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

interface ApologyLetterProps {
  onStartSong?: () => void;
}

export const ApologyLetter: React.FC<ApologyLetterProps> = ({ onStartSong }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".letter-stage", {
        y: 28,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (isOpen || isOpening) return;
    onStartSong?.();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsOpen(true);
      return;
    }

    setIsOpening(true);
    openTimerRef.current = window.setTimeout(() => {
      setIsOpen(true);
      setIsOpening(false);
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.55 },
        colors: ["#FFD6E7", "#F8BBD0", "#E6DDFB", "#F46C95"],
      });
    }, 450);
  };

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-4xl px-4 py-16 sm:py-24"
    >
      <div className="letter-stage">
        <div className="mb-10 text-center">
          <Badge variant="lavender" className="mb-3">
            <MailOpen className="h-3.5 w-3.5" />
            <span>The Apology Letter</span>
          </Badge>
          <h2 className="font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
            From My Heart to Yours 💌
          </h2>
        </div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, y: -18 }}
              transition={{ duration: 0.35 }}
              className="mx-auto max-w-xl"
            >
              <div className="relative">
                {/* Floating mini accents around envelope */}
                <motion.span
                  animate={{ y: [0, -10, 0], rotate: [-8, 8, -8] }}
                  transition={{ duration: 2.8, repeat: Infinity }}
                  className="pointer-events-none absolute -right-3 -top-3 z-20 text-2xl select-none"
                  aria-hidden="true"
                >
                  🦋
                </motion.span>
                <motion.span
                  animate={{ y: [0, -8, 0], scale: [1, 1.15, 1] }}
                  transition={{ duration: 2.2, delay: 0.6, repeat: Infinity }}
                  className="pointer-events-none absolute -left-3 bottom-4 z-20 text-2xl select-none"
                  aria-hidden="true"
                >
                  🌷
                </motion.span>

                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleOpenEnvelope}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenEnvelope();
                    }
                  }}
                  aria-label="Open apology letter envelope"
                  className="group relative cursor-pointer overflow-hidden rounded-[2.25rem] border-2 border-white/90 bg-gradient-to-br from-[#FFD6E7] via-[#FFF9F5] to-[#E6DDFB] p-8 sm:p-12 shadow-romantic-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4AFC4] dark:border-[#8b4668] dark:from-[#401e33] dark:via-[#2c1726] dark:to-[#322142]"
                >
                  {/* Animated Envelope Top Flap */}
                  <motion.div
                    animate={
                      isOpening
                        ? { rotateX: 180, opacity: 0.4 }
                        : { rotateX: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.42, ease: "easeInOut" }}
                    style={{
                      transformOrigin: "top center",
                      transformStyle: "preserve-3d",
                    }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#F8BBD0]/80 to-transparent clip-envelope dark:from-[#703050]/80"
                  />

                  {/* Decorative Wax Seal */}
                  <div className="relative z-10 flex flex-col items-center py-4 text-center">
                    <div className="relative mb-6 flex items-center justify-center">
                      {!isOpening && (
                        <motion.span
                          animate={{ scale: [1, 1.42], opacity: [0.55, 0] }}
                          transition={{ duration: 1.9, repeat: Infinity, ease: "easeOut" }}
                          aria-hidden="true"
                          className="pointer-events-none absolute h-20 w-20 rounded-full border-2 border-[#F46C95]/75"
                        />
                      )}
                      <motion.div
                        animate={
                          isOpening
                            ? { scale: 1.35, rotate: -18, opacity: 0 }
                            : { scale: [1, 1.1, 1], rotate: [0, 3, -3, 0] }
                        }
                        transition={
                          isOpening
                            ? { duration: 0.35 }
                            : { duration: 2.4, repeat: Infinity }
                        }
                        className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/90 bg-gradient-to-br from-[#F46C95] to-[#d94d7a] text-white shadow-lg"
                      >
                        <Heart className="h-9 w-9 fill-white" />
                      </motion.div>
                    </div>

                    <p className="font-handwritten text-3xl font-semibold text-[#563B50] sm:text-4xl dark:text-[#FFE7F1]">
                      {LETTER_CONTENT.envelopeFront}
                    </p>

                    <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#563B50]/80 sm:text-sm dark:text-[#FFD6E7]/85">
                      <Sparkles className="h-4 w-4 text-[#d95384] animate-pulse" />
                      <span>{LETTER_CONTENT.envelopeHint}</span>
                    </p>

                    <div className="mt-6">
                      <Button
                        type="button"
                        variant="romantic"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenEnvelope();
                        }}
                      >
                        {isOpening ? "Opening..." : "Open Letter 💌"}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 165, damping: 18 }}
            >
              <Card className="relative overflow-hidden border-2 border-[#F8BBD0]/85 bg-[#FFF9F5]/95 shadow-romantic-lg dark:border-[#783c5c] dark:bg-[#281523]/95">
                <div className="h-2.5 w-full bg-gradient-to-r from-[#FFD6E7] via-[#F4AFC4] to-[#E6DDFB]" />

                <CardContent className="p-6 sm:p-10 md:p-14">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <motion.span
                        animate={{ rotate: [0, 12, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="text-2xl"
                      >
                        💌
                      </motion.span>
                      <h3 className="font-display text-2xl font-bold text-[#563B50] sm:text-3xl dark:text-[#FFE7F1]">
                        {LETTER_CONTENT.heading}
                      </h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                      className="text-xs opacity-75 hover:opacity-100"
                    >
                      Fold envelope again 💌
                    </Button>
                  </div>

                  <div className="space-y-4 text-base leading-relaxed text-[#563B50]/90 sm:text-lg sm:leading-8 dark:text-[#FFE7F1]/90">
                    {LETTER_CONTENT.paragraphs.map((para, idx) => (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 * idx, duration: 0.4 }}
                        className={
                          idx === LETTER_CONTENT.paragraphs.length - 1
                            ? "pt-2 font-medium text-[#b64875] dark:text-[#F8BBD0]"
                            : ""
                        }
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="mt-8 flex items-center justify-end gap-2 border-t border-[#F8BBD0]/50 pt-6 text-right dark:border-[#6e3a56]/60"
                  >
                    <p className="font-handwritten text-3xl font-bold text-[#b64875] sm:text-4xl dark:text-[#FFD6E7]">
                      {LETTER_CONTENT.signature}
                    </p>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
