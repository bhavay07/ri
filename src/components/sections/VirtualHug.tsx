import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { HUG_CONTENT } from "@/config/siteContent";
import { TeddyBear } from "@/components/TeddyBear";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  scale: number;
  emoji: string;
}

function getHugLevel(count: number): string {
  if (count >= 10) return "Infinite Cuddle Loop ♾️💖";
  if (count >= 6) return "Maximum Pyaar Squish 😂❤️";
  if (count >= 3) return "Super Warm Jhappi 🧸✨";
  return "Sweet Hug Delivered 💗";
}

export const VirtualHug: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hugCount, setHugCount] = useState(0);
  const [isHugging, setIsHugging] = useState(false);
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hug-gsap-card", {
        y: 42,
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

  const triggerHug = () => {
    setHugCount((c) => c + 1);
    setIsHugging(true);

    const emojis = ["💗", "🤗", "💖", "✨", "🧸", "💕", "💋"];
    const batchId = Date.now();
    const newHearts: BurstHeart[] = Array.from({ length: 16 }).map((_, i) => {
      const angle = (i / 16) * Math.PI * 2;
      const dist = 75 + (i % 4) * 30;
      return {
        id: batchId + i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 20,
        scale: 0.9 + (i % 3) * 0.25,
        emoji: emojis[i % emojis.length],
      };
    });

    setBurstHearts(newHearts);

    window.setTimeout(() => {
      setIsHugging(false);
    }, 1150);
  };

  return (
    <section
      id="hug"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-4xl px-4 py-16 sm:py-24"
    >
      <div className="hug-gsap-card">
        <Card className="relative overflow-hidden border-2 border-white/90 bg-gradient-to-br from-[#FFD6E7]/65 via-white/92 to-[#E6DDFB]/65 p-4 sm:p-10 text-center shadow-romantic-lg dark:border-[#783c5c] dark:from-[#391b2f] dark:via-[#281523] dark:to-[#2e1e3c]">
          <CardContent className="pt-4">
            <Badge variant="rose" className="mb-3">
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span>The Virtual Hug Section</span>
            </Badge>

            <h2 className="font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
              {HUG_CONTENT.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#563B50]/80 sm:text-base dark:text-[#FFE7F1]/80">
              {HUG_CONTENT.subtitle}
            </p>

            {/* Huge Interactive Teddy Bear Stage */}
            <div className="relative my-8 flex items-center justify-center">
              <div className="relative inline-flex items-center justify-center">
                {/* Expanding hug pulse rings */}
                <AnimatePresence>
                  {isHugging && (
                    <motion.div
                      key={`ring-${hugCount}`}
                      initial={{ scale: 0.65, opacity: 0.85 }}
                      animate={{ scale: 1.75, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.95, ease: "easeOut" }}
                      className="pointer-events-none absolute h-56 w-56 rounded-full border-4 border-[#F46C95]/65"
                    />
                  )}
                </AnimatePresence>

                <TeddyBear
                  mood={isHugging ? "hugging" : "open-arms"}
                  size="xl"
                  onClick={triggerHug}
                  speechLines={[
                    "Aaja golu hug lele 🧸",
                    "Tight squishhhh! 💗",
                    "Zero return policy 😂❤️",
                  ]}
                />

                {/* Bursting Floating Hearts */}
                <AnimatePresence>
                  {burstHearts.map((h) => (
                    <motion.span
                      key={h.id}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.3 }}
                      animate={{
                        opacity: 0,
                        x: h.x,
                        y: h.y,
                        scale: h.scale,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                      className="pointer-events-none absolute text-2xl sm:text-3xl select-none"
                    >
                      {h.emoji}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {hugCount > 0 && (
              <div className="mb-4 flex flex-wrap justify-center gap-2">
                <Badge variant="lavender" className="text-xs sm:text-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Virtual hugs delivered: {hugCount} 🧸💗</span>
                </Badge>
                <Badge variant="rose" className="text-xs sm:text-sm">
                  {getHugLevel(hugCount)}
                </Badge>
              </div>
            )}

            <AnimatePresence mode="wait">
              {hugCount > 0 && (
                <motion.div
                  key={hugCount}
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ type: "spring", stiffness: 240, damping: 18 }}
                  className="mx-auto mb-7 max-w-xl rounded-3xl border border-[#F4AFC4]/70 bg-white/92 px-6 py-4 text-sm font-medium leading-relaxed text-[#563B50] shadow-romantic sm:text-base dark:border-[#99476f] dark:bg-[#3a1d31]/90 dark:text-[#FFE7F1]"
                >
                  {
                    HUG_CONTENT.messages[
                      Math.min(hugCount - 1, HUG_CONTENT.messages.length - 1)
                    ]
                  }
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="inline-block"
            >
              <Button size="lg" variant="romantic" onClick={triggerHug}>
                {HUG_CONTENT.buttonLabel}
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
