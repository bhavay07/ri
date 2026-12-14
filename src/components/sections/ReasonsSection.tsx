import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Flower2, Heart, RotateCcw, Sparkles } from "lucide-react";
import { REASONS_CONTENT } from "@/config/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export const ReasonsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [flippedIds, setFlippedIds] = useState<Record<number, boolean>>({});
  const [recentSparkleId, setRecentSparkleId] = useState<number | null>(null);
  const [celebratedAll, setCelebratedAll] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".reason-gsap-cell", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const flippedCount = Object.values(flippedIds).filter(Boolean).length;

  useEffect(() => {
    if (flippedCount === REASONS_CONTENT.reasons.length && !celebratedAll) {
      setCelebratedAll(true);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        confetti({
          particleCount: 60,
          spread: 75,
          origin: { y: 0.65 },
          colors: ["#FFD6E7", "#F8BBD0", "#E6DDFB", "#F46C95"],
        });
      }
    }
  }, [flippedCount, celebratedAll]);

  const toggleCard = (id: number) => {
    setFlippedIds((prev) => {
      const nextVal = !prev[id];
      if (nextVal) {
        setRecentSparkleId(id);
        window.setTimeout(() => {
          setRecentSparkleId((curr) => (curr === id ? null : curr));
        }, 700);
      }
      return { ...prev, [id]: nextVal };
    });
  };

  const revealAll = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const next: Record<number, boolean> = {};
      REASONS_CONTENT.reasons.forEach((r) => {
        next[r.id] = true;
      });
      setFlippedIds(next);
      return;
    }

    REASONS_CONTENT.reasons.forEach((r, index) => {
      window.setTimeout(() => {
        setFlippedIds((prev) => ({ ...prev, [r.id]: true }));
        setRecentSparkleId(r.id);
        window.setTimeout(() => {
          setRecentSparkleId((curr) => (curr === r.id ? null : curr));
        }, 550);
      }, index * 85);
    });
  };

  const resetAll = () => {
    setFlippedIds({});
    setCelebratedAll(false);
  };

  return (
    <section
      id="reasons"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:py-24"
    >
      <div className="mb-10 text-center">
        <Badge variant="rose" className="mb-3">
          <Flower2 className="h-3.5 w-3.5" />
          <span>Reasons Why You Are Special</span>
        </Badge>
        <h2 className="font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
          {REASONS_CONTENT.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-[#563B50]/80 dark:text-[#FFE7F1]/80">
          {REASONS_CONTENT.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Badge variant="cream">
            Revealed: {flippedCount} / {REASONS_CONTENT.reasons.length} 💗
          </Badge>
          {flippedCount < REASONS_CONTENT.reasons.length ? (
            <Button variant="lavender" size="sm" onClick={revealAll}>
              <Sparkles className="h-3.5 w-3.5" />
              <span>Reveal all reasons</span>
            </Button>
          ) : (
            <Button variant="blush" size="sm" onClick={resetAll}>
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Flip cards back</span>
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {REASONS_CONTENT.reasons.map((reason, idx) => {
          const isFlipped = !!flippedIds[reason.id];
          const isSparkling = recentSparkleId === reason.id;

          return (
            <div key={reason.id} className="reason-gsap-cell perspective-1000 relative h-56">
              {/* Mini sparkle burst on flip */}
              <AnimatePresence>
                {isSparkling && (
                  <div className="pointer-events-none absolute inset-x-0 -top-3 z-20 flex justify-center gap-2">
                    {["✨", "💗", "🌸"].map((em, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 1, y: 6, scale: 0.5 }}
                        animate={{ opacity: 0, y: -28, x: (i - 1) * 14, scale: 1.2 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-base"
                      >
                        {em}
                      </motion.span>
                    ))}
                  </div>
                )}
              </AnimatePresence>

              <motion.button
                type="button"
                onClick={() => toggleCard(reason.id)}
                aria-pressed={isFlipped}
                aria-label={`${reason.hint}: ${isFlipped ? reason.text : "Tap to reveal"}`}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                whileHover={{ y: -6, rotateZ: idx % 2 === 0 ? 1.5 : -1.5 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="preserve-3d relative h-full w-full cursor-pointer rounded-3xl text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4AFC4]"
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-between rounded-3xl border-2 border-white/90 bg-gradient-to-br from-[#FFD6E7]/85 via-white/92 to-[#E6DDFB]/85 p-5 text-center shadow-romantic backdrop-blur-xl dark:border-[#783c5c] dark:from-[#3d1e32] dark:via-[#2c1726] dark:to-[#322142]">
                  <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#b64875] shadow-sm dark:bg-[#4c243d] dark:text-[#FFD6E7]">
                    {reason.hint}
                  </span>

                  <motion.div
                    animate={{ scale: [1, 1.09, 1] }}
                    transition={{
                      duration: 2.2,
                      delay: idx * 0.18,
                      repeat: Infinity,
                    }}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-inner dark:bg-[#49223a]"
                  >
                    <Heart className="h-7 w-7 fill-[#F4AFC4] text-[#F46C95]" />
                  </motion.div>

                  <span className="font-handwritten text-xl text-[#563B50]/85 dark:text-[#FFD6E7]/90">
                    Tap to reveal 🌸
                  </span>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-between rounded-3xl border-2 border-[#F4AFC4] bg-[#FFF9F5]/98 p-5 text-center shadow-romantic-lg dark:border-[#a84b76] dark:bg-[#2a1524]">
                  <Badge variant="rose" className="text-[11px]">
                    {reason.badge}
                  </Badge>

                  <p className="font-display text-base font-semibold leading-snug text-[#563B50] dark:text-[#FFE7F1]">
                    {reason.text}
                  </p>

                  <span className="text-xs font-medium text-[#b64875]/80 dark:text-[#F8BBD0]/80">
                    #{reason.id} · Dil se 💗
                  </span>
                </div>
              </motion.button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
