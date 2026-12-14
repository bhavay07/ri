import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Heart, Sparkles, Star, ArrowDown } from "lucide-react";
import { WISH_AND_ANVI_CONTENT } from "@/config/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const TWINKLE_STARS = [
  { id: 1, left: "8%", top: "14%", delay: 0, size: "text-sm" },
  { id: 2, left: "86%", top: "12%", delay: 0.4, size: "text-base" },
  { id: 3, left: "16%", top: "78%", delay: 0.9, size: "text-xs" },
  { id: 4, left: "90%", top: "70%", delay: 1.3, size: "text-sm" },
  { id: 5, left: "50%", top: "8%", delay: 0.7, size: "text-xs" },
  { id: 6, left: "74%", top: "84%", delay: 1.6, size: "text-base" },
];

interface WishesAndAnviSectionProps {
  onProceedToForgiveness?: () => void;
}

export const WishesAndAnviSection: React.FC<WishesAndAnviSectionProps> = ({
  onProceedToForgiveness,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [wishIndex, setWishIndex] = useState(0);
  const [wishCount, setWishCount] = useState(1);
  const [shootingStarKey, setShootingStarKey] = useState(0);
  const [anviAccepted, setAnviAccepted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".wishes-gsap-card", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSendWish = () => {
    setWishIndex((prev) => (prev + 1) % WISH_AND_ANVI_CONTENT.wishes.length);
    setWishCount((c) => c + 1);
    setShootingStarKey((k) => k + 1);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 28,
        spread: 65,
        origin: { y: 0.6 },
        colors: ["#E6DDFB", "#FFD6E7", "#F4AFC4", "#FFF5B8"],
      });
    }
  };

  const handleAnviAccept = () => {
    if (!anviAccepted) {
      setAnviAccepted(true);
    }
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.65 },
        colors: ["#FFD6E7", "#F8BBD0", "#E6DDFB", "#F46C95"],
      });
    }
  };

  const currentWish = WISH_AND_ANVI_CONTENT.wishes[wishIndex];

  return (
    <section
      id="wishes"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:py-24"
    >
      <div className="mb-10 text-center">
        <Badge variant="lavender" className="mb-3 px-4 py-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#7e57c2]" />
          <span>{WISH_AND_ANVI_CONTENT.badge}</span>
        </Badge>
        <h2 className="font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
          {WISH_AND_ANVI_CONTENT.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-[#563B50]/85 sm:text-lg dark:text-[#FFE7F1]/85">
          {WISH_AND_ANVI_CONTENT.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Card 1: Animated 11:11 Wishing Portal */}
        <div className="wishes-gsap-card lg:col-span-6">
          <Card className="relative h-full overflow-hidden border-2 border-[#b594eb]/60 bg-gradient-to-br from-[#2a183b] via-[#3a1d3d] to-[#4c2448] text-[#FFE7F1] shadow-romantic-lg dark:border-[#9e7be0]/65">
            {/* Twinkling Stars Backdrop */}
            {TWINKLE_STARS.map((star) => (
              <motion.span
                key={star.id}
                aria-hidden="true"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [0.8, 1.25, 0.8],
                  rotate: [0, 15, 0],
                }}
                transition={{
                  duration: 2.6,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`pointer-events-none absolute select-none text-[#FFF3C4] ${star.size}`}
                style={{ left: star.left, top: star.top }}
              >
                ✦
              </motion.span>
            ))}

            {/* Animated Shooting Star Streak on Wish Click */}
            <AnimatePresence>
              {shootingStarKey > 0 && (
                <motion.div
                  key={shootingStarKey}
                  initial={{ x: -60, y: 20, opacity: 1, scale: 0.7 }}
                  animate={{ x: 420, y: 150, opacity: 0, scale: 1.2 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: "easeOut" }}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-6 z-20 flex items-center gap-1"
                >
                  <span className="h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent via-[#FFD6E7] to-[#FFF5B8]" />
                  <span className="text-xl">🌠</span>
                </motion.div>
              )}
            </AnimatePresence>

            <CardContent className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-9">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#FFD6E7] backdrop-blur-md">
                    <Clock className="h-3.5 w-3.5 text-[#FFD6E7]" />
                    <span>{WISH_AND_ANVI_CONTENT.clockLabel}</span>
                  </span>
                  <span className="rounded-full bg-[#F46C95]/25 px-3 py-1 text-xs font-semibold text-[#FFD6E7]">
                    Wishes Sent: {wishCount} 🌠
                  </span>
                </div>

                {/* Glowing Pulsing 11:11 Clock */}
                <div className="my-4 flex flex-col items-center justify-center">
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 24px rgba(244, 175, 196, 0.3)",
                        "0 0 46px rgba(230, 221, 251, 0.6)",
                        "0 0 24px rgba(244, 175, 196, 0.3)",
                      ],
                    }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex items-center justify-center rounded-3xl border border-white/25 bg-white/10 px-8 py-4 backdrop-blur-xl"
                  >
                    <span className="font-display text-5xl font-bold tracking-widest text-[#FFF9F5] sm:text-6xl">
                      11
                      <motion.span
                        animate={{ opacity: [1, 0.25, 1] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                        className="mx-1 text-[#F4AFC4]"
                      >
                        :
                      </motion.span>
                      11
                    </span>
                  </motion.div>
                  <p className="mt-2 font-handwritten text-xl text-[#F8BBD0]">
                    Every 11:11 belongs to you, Ridhi ✨
                  </p>
                </div>

                {/* Animated Wish Card */}
                <div className="mt-5 min-h-[126px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentWish.id}
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 230, damping: 20 }}
                      className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md"
                    >
                      <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F4AFC4]">
                        <Star className="h-3.5 w-3.5 fill-[#FFF3C4] text-[#FFF3C4]" />
                        <span>{currentWish.tag}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#FFF9F5]/95 sm:text-base">
                        {currentWish.text}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-[#FFD6E7]/75">
                  Wish {wishIndex + 1} of {WISH_AND_ANVI_CONTENT.wishes.length}
                </span>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.94 }}>
                  <Button
                    type="button"
                    variant="romantic"
                    size="sm"
                    onClick={handleSendWish}
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{WISH_AND_ANVI_CONTENT.wishButtonLabel}</span>
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Card 2: Little Sister Anvi's Heartfelt Appeal */}
        <div className="wishes-gsap-card lg:col-span-6">
          <Card className="relative flex h-full flex-col justify-between overflow-hidden border-2 border-[#F4AFC4]/85 bg-gradient-to-br from-[#FFF9F5]/95 via-[#FFD6E7]/55 to-[#E6DDFB]/65 shadow-romantic-lg dark:border-[#99476f] dark:from-[#34182b]/95 dark:via-[#2a1524]/95 dark:to-[#322142]/95">
            {/* Floating Crown & Heart Stickers */}
            <motion.span
              animate={{ y: [0, -8, 0], rotate: [-6, 6, -6] }}
              transition={{ duration: 3.4, repeat: Infinity }}
              className="pointer-events-none absolute right-5 top-5 text-2xl select-none"
              aria-hidden="true"
            >
              👑
            </motion.span>

            <CardContent className="flex h-full flex-col justify-between p-6 sm:p-9">
              <div>
                <Badge variant="rose" className="mb-3">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  <span>{WISH_AND_ANVI_CONTENT.anviCard.badge}</span>
                </Badge>

                <h3 className="font-display text-2xl font-bold leading-snug text-[#563B50] sm:text-3xl dark:text-[#FFE7F1]">
                  {WISH_AND_ANVI_CONTENT.anviCard.title}
                </h3>

                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#563B50]/90 sm:text-base dark:text-[#FFE7F1]/90">
                  {WISH_AND_ANVI_CONTENT.anviCard.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === WISH_AND_ANVI_CONTENT.anviCard.paragraphs.length - 1
                          ? "rounded-2xl border border-[#F4AFC4]/70 bg-white/80 px-4 py-3 font-medium text-[#b64875] shadow-sm dark:border-[#8c4368] dark:bg-[#3f1f35]/80 dark:text-[#FFD6E7]"
                          : ""
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <AnimatePresence mode="wait">
                  {!anviAccepted ? (
                    <motion.div
                      key="anvi-ask"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <Button
                        type="button"
                        variant="romantic"
                        size="lg"
                        onClick={handleAnviAccept}
                        className="w-full font-semibold"
                      >
                        {WISH_AND_ANVI_CONTENT.anviCard.buttonLabel}
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="anvi-accepted"
                      initial={{ opacity: 0, scale: 0.93, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 230, damping: 18 }}
                      className="rounded-3xl border-2 border-[#F46C95]/75 bg-white/92 p-4 text-center shadow-romantic dark:border-[#a84b76] dark:bg-[#3a1d31]/90"
                    >
                      <p className="text-sm font-semibold text-[#b64875] sm:text-base dark:text-[#FFD6E7]">
                        {WISH_AND_ANVI_CONTENT.anviCard.acceptedMessage}
                      </p>
                      {onProceedToForgiveness && (
                        <Button
                          type="button"
                          variant="blush"
                          size="sm"
                          onClick={onProceedToForgiveness}
                          className="mt-3"
                        >
                          <span>Go to Final Chance</span>
                          <ArrowDown className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
