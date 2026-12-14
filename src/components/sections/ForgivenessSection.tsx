import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { HeartHandshake, Sparkles, ArrowDown } from "lucide-react";
import { FORGIVENESS_CONTENT } from "@/config/siteContent";
import { TeddyBear } from "@/components/TeddyBear";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

interface ForgivenessSectionProps {
  onSkipToGift: () => void;
}

const BRIBE_EMOJIS = ["🍫", "🌹", "🥺", "🧸", "💗"];

export const ForgivenessSection: React.FC<ForgivenessSectionProps> = ({
  onSkipToGift,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [forgiven, setForgiven] = useState(false);
  const [notYetIndex, setNotYetIndex] = useState(-1);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".forgive-gsap-box", {
        y: 44,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const launchConfetti = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const colors = ["#FFD6E7", "#F8BBD0", "#F4AFC4", "#E6DDFB", "#F46C95"];
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.6 },
      colors,
    });

    window.setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 65,
        origin: { x: 0.1, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 65,
        origin: { x: 0.9, y: 0.7 },
        colors,
      });
    }, 240);
  };

  const handleForgive = () => {
    setForgiven(true);
    launchConfetti();
  };

  const handleNotYet = () => {
    setNotYetIndex((prev) => prev + 1);
  };

  const currentNotYetMessage =
    notYetIndex >= 0
      ? FORGIVENESS_CONTENT.notYetMessages[
          notYetIndex % FORGIVENESS_CONTENT.notYetMessages.length
        ]
      : null;

  return (
    <section
      id="forgiveness"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-4xl px-4 py-16 sm:py-24"
    >
      <div className="forgive-gsap-box">
        <Card className="relative overflow-hidden border-2 border-[#F8BBD0]/85 bg-white/88 p-5 sm:p-12 text-center shadow-romantic-lg dark:border-[#783c5c] dark:bg-[#2a1625]/92">
          <CardContent className="pt-2">
            <Badge variant="lavender" className="mb-3">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>No Pressure, Just Honesty</span>
            </Badge>

            <h2 className="font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
              {FORGIVENESS_CONTENT.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-base text-[#563B50]/80 sm:text-lg dark:text-[#FFE7F1]/80">
              {FORGIVENESS_CONTENT.subtitle}
            </p>

            <div className="my-5 flex justify-center">
              <TeddyBear
                mood={
                  forgiven
                    ? "celebrating"
                    : notYetIndex >= 0
                    ? "shy"
                    : "holding-heart"
                }
                size="lg"
                speechLines={
                  forgiven
                    ? ["YAYYYY! 🥳💖", "Best day ever!!", "Thank you Ridhi 🥹"]
                    : ["Please maaf kar do 🥺", "Chocolate bhi dunga 🍫", "Dil se sorry 💗"]
                }
              />
            </div>

            <AnimatePresence mode="wait">
              {!forgiven ? (
                <motion.div
                  key="ask-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <motion.div
                      whileHover={{ scale: 1.07, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      animate={
                        notYetIndex >= 0
                          ? { scale: [1, 1.05, 1] }
                          : undefined
                      }
                      transition={{ duration: 0.9, repeat: notYetIndex >= 0 ? Infinity : 0 }}
                    >
                      <Button
                        size="lg"
                        variant="romantic"
                        onClick={handleForgive}
                        className="w-full sm:w-auto min-w-[230px] font-semibold"
                      >
                        {FORGIVENESS_CONTENT.forgiveButton}
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.94 }}
                      animate={
                        notYetIndex >= 0
                          ? {
                              rotate: [0, -4, 4, -3, 0],
                              scale: Math.max(0.86, 1 - (notYetIndex + 1) * 0.03),
                            }
                          : undefined
                      }
                      transition={{ duration: 0.35 }}
                    >
                      <Button
                        size="lg"
                        variant="blush"
                        onClick={handleNotYet}
                        className="w-full sm:w-auto min-w-[220px]"
                      >
                        {notYetIndex >= 0
                          ? FORGIVENESS_CONTENT.notYetButtonLabels[
                              (notYetIndex + 1) %
                                FORGIVENESS_CONTENT.notYetButtonLabels.length
                            ]
                          : FORGIVENESS_CONTENT.notYetButton}
                      </Button>
                    </motion.div>
                  </div>

                  <AnimatePresence mode="wait">
                    {currentNotYetMessage && (
                      <motion.div
                        key={notYetIndex}
                        initial={{ opacity: 0, y: 12, scale: 0.93 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ type: "spring", stiffness: 260, damping: 18 }}
                        className="mx-auto max-w-md rounded-3xl border border-[#F4AFC4]/70 bg-[#FFD6E7]/65 px-5 py-4 text-sm font-medium text-[#563B50] shadow-sm sm:text-base dark:border-[#99476f] dark:bg-[#49223a]/85 dark:text-[#FFD6E7]"
                      >
                        <div className="mb-1.5 flex justify-center gap-2 text-lg">
                          {BRIBE_EMOJIS.map((em, i) => (
                            <motion.span
                              key={i}
                              animate={{ y: [0, -5, 0] }}
                              transition={{
                                delay: i * 0.12,
                                duration: 1.5,
                                repeat: Infinity,
                              }}
                            >
                              {em}
                            </motion.span>
                          ))}
                        </div>
                        {currentNotYetMessage}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  key="forgiven-state"
                  initial={{ opacity: 0, scale: 0.88, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 210, damping: 16 }}
                  className="mx-auto max-w-xl rounded-3xl border-2 border-[#F4AFC4] bg-gradient-to-br from-[#FFD6E7]/75 via-[#FFF9F5] to-[#E6DDFB]/75 p-6 sm:p-8 shadow-romantic dark:border-[#a84b76] dark:from-[#49223a] dark:to-[#322142]"
                >
                  <div className="mb-3 flex justify-center gap-2 text-2xl">
                    <Sparkles className="h-7 w-7 text-[#d95384] animate-spin" />
                    <span>🥳</span>
                    <span>💖</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#b64875] sm:text-3xl dark:text-[#FFD6E7]">
                    {FORGIVENESS_CONTENT.forgivenHeading}
                  </h3>
                  <div className="mt-3 space-y-1.5 text-base font-medium text-[#563B50] sm:text-lg dark:text-[#FFE7F1]">
                    {FORGIVENESS_CONTENT.forgivenLines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  <Button
                    variant="lavender"
                    size="sm"
                    onClick={launchConfetti}
                    className="mt-5"
                  >
                    More celebration confetti! 🎉
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Always allow skipping without pressure */}
            <div className="mt-8 border-t border-[#F8BBD0]/40 pt-5 dark:border-[#6e3a56]/50">
              <button
                type="button"
                onClick={onSkipToGift}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#563B50]/70 underline-offset-4 transition hover:text-[#563B50] hover:underline sm:text-sm dark:text-[#FFD6E7]/75 dark:hover:text-[#FFD6E7]"
              >
                <span>{FORGIVENESS_CONTENT.skipLabel}</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
