import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, ArrowDown, Music2 } from "lucide-react";
import { HERO_CONTENT } from "@/config/siteContent";
import { TeddyBear } from "@/components/TeddyBear";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroSectionProps {
  onProceedToLetter: () => void;
  onStartSong: () => void;
  isMusicOn: boolean;
  onToggleMusic: () => void;
}

const HERO_FLOATERS = [
  { id: 1, icon: "💗", left: "7%", top: "20%" },
  { id: 2, icon: "🌸", left: "89%", top: "17%" },
  { id: 3, icon: "✨", left: "14%", top: "76%" },
  { id: 4, icon: "💖", left: "85%", top: "73%" },
  { id: 5, icon: "🌷", left: "24%", top: "13%" },
  { id: 6, icon: "⭐", left: "74%", top: "13%" },
  { id: 7, icon: "🎀", left: "5%", top: "50%" },
  { id: 8, icon: "🦋", left: "92%", top: "48%" },
];

const PLEAD_EMOJIS = ["🥺", "🍫", "🧸", "💗", "🙏"];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onProceedToLetter,
  onStartSong,
  isMusicOn,
  onToggleMusic,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const transitionOverlayRef = useRef<HTMLDivElement>(null);
  const [angryClicks, setAngryClicks] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // GSAP cinematic entrance for background backdrop + floating stage
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-gsap-backdrop", {
        scale: 0.9,
        opacity: 0,
        duration: 1.15,
        ease: "power3.out",
      });

      gsap.to(".hero-floater", {
        y: -18,
        rotation: 8,
        duration: 2.6,
        stagger: 0.22,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAccept = () => {
    if (isTransitioning) return;
    onStartSong();
    setIsTransitioning(true);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !transitionOverlayRef.current) {
      onProceedToLetter();
      setIsTransitioning(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onProceedToLetter();
        gsap.to(transitionOverlayRef.current, {
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          onComplete: () => setIsTransitioning(false),
        });
      },
    });

    tl.fromTo(
      transitionOverlayRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.48, ease: "power2.inOut" }
    );
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFD6E7]/85 via-[#FFF9F5] to-[#E6DDFB]/55 px-4 pt-24 pb-16 dark:from-[#36162b] dark:via-[#23121f] dark:to-[#2b1a38]"
    >
      {/* GSAP Soft Transition Veil */}
      <div
        ref={transitionOverlayRef}
        className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-gradient-to-br from-[#FFD6E7]/95 via-[#FFF9F5]/95 to-[#E6DDFB]/95 opacity-0 backdrop-blur-md dark:from-[#3d1930]/95 dark:to-[#251223]/95"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-3 text-[#563B50] dark:text-[#FFD6E7]">
          <Heart className="h-14 w-14 fill-[#F46C95] text-[#F46C95] animate-bounce" />
          <span className="font-handwritten text-3xl">
            Opening my heart for you... 💌
          </span>
        </div>
      </div>

      {/* GSAP-animated floating emojis */}
      {HERO_FLOATERS.map((f) => (
        <span
          key={f.id}
          className="hero-floater pointer-events-none absolute hidden text-2xl sm:block sm:text-3xl opacity-80 select-none"
          style={{ left: f.left, top: f.top }}
          aria-hidden="true"
        >
          {f.icon}
        </span>
      ))}

      {/* Main Glassmorphic Hero Stage */}
      <div className="hero-gsap-backdrop relative z-10 mx-auto w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[2.5rem] border-2 border-white/85 bg-white/78 px-6 py-10 text-center shadow-romantic-lg backdrop-blur-2xl sm:px-12 sm:py-14 dark:border-[#783c5c]/65 dark:bg-[#2a1625]/82"
        >
          {/* Cute Corner Sticker Badges */}
          <motion.span
            animate={{ rotate: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-3 -top-3 hidden rounded-full border border-white bg-[#FFD6E7] px-3 py-1 text-lg shadow-sm sm:inline-block"
            aria-hidden="true"
          >
            🎀
          </motion.span>
          <motion.span
            animate={{ rotate: [6, -6, 6] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-3 -top-3 hidden rounded-full border border-white bg-[#E6DDFB] px-3 py-1 text-lg shadow-sm sm:inline-block"
            aria-hidden="true"
          >
            🧸
          </motion.span>

          <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
            <Badge variant="rose" className="px-4 py-1.5 text-xs sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#d95384]" />
              <span>A tiny peace offering for Ridhi</span>
            </Badge>
            <button
              type="button"
              onClick={onToggleMusic}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F4AFC4]/80 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#b64875] shadow-sm transition hover:bg-[#FFD6E7]/70 dark:border-[#8c4368] dark:bg-[#3a1d31]/85 dark:text-[#FFD6E7]"
            >
              <Music2 className={`h-3.5 w-3.5 ${isMusicOn ? "animate-pulse text-[#d94d7a]" : ""}`} />
              <span>
                {isMusicOn
                  ? "Playing: Choo Lo — The Local Train 🎵"
                  : "Tap to play our song: Choo Lo 🎵"}
              </span>
            </button>
          </div>

          {/* Animated Teddy Bear with pulsing heart halo */}
          <div className="relative my-2 flex justify-center">
            <motion.div
              animate={{ scale: [0.95, 1.07, 0.95], opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border-2 border-dashed border-[#F4AFC4]/70"
            />
            <TeddyBear
              mood={angryClicks > 0 ? "shy" : "holding-heart"}
              size="lg"
              speechLines={[
                "Tap Okay bolo na 🥺💗",
                "Teddy is begging u!",
                "2 minute please? 🧸",
              ]}
            />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-2 font-display text-4xl font-bold tracking-tight text-[#563B50] sm:text-5xl md:text-6xl dark:text-[#FFE7F1]"
          >
            {HERO_CONTENT.heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.6 }}
            className="mt-3 font-handwritten text-2xl text-[#b64875] sm:text-3xl dark:text-[#F8BBD0]"
          >
            {HERO_CONTENT.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#563B50]/85 sm:text-lg dark:text-[#FFE7F1]/85"
          >
            {HERO_CONTENT.body}
          </motion.p>

          {/* Interactive Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.6 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.div
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.95 }}
              animate={{ scale: angryClicks > 0 ? [1, 1.05, 1] : 1 }}
              transition={{ duration: 0.8, repeat: angryClicks > 0 ? Infinity : 0 }}
            >
              <Button
                size="lg"
                variant="romantic"
                onClick={handleAccept}
                className="w-full sm:w-auto min-w-[210px] font-semibold"
              >
                {HERO_CONTENT.acceptButton}
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              animate={
                angryClicks > 0
                  ? {
                      x: [0, -7, 7, -5, 5, 0],
                      scale: Math.max(0.86, 1 - angryClicks * 0.03),
                    }
                  : undefined
              }
              transition={{ duration: 0.4 }}
            >
              <Button
                size="lg"
                variant="blush"
                onClick={() => setAngryClicks((c) => c + 1)}
                className="w-full sm:w-auto min-w-[230px]"
              >
                {angryClicks >= 4
                  ? "Ab toh thoda smile karo 🥺"
                  : angryClicks >= 2
                  ? "Still gussa hoon 😤"
                  : HERO_CONTENT.angryButton}
              </Button>
            </motion.div>
          </motion.div>

          {/* Second Button Reaction + Pleading Emoji Burst */}
          <AnimatePresence mode="wait">
            {angryClicks > 0 && (
              <motion.div
                key={angryClicks}
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="relative mx-auto mt-6 max-w-lg rounded-3xl border border-[#F4AFC4]/80 bg-[#FFD6E7]/65 px-5 py-4 text-sm font-medium text-[#563B50] shadow-sm dark:border-[#99476f] dark:bg-[#49223a]/85 dark:text-[#FFD6E7] sm:text-base"
              >
                <div className="mb-1 flex justify-center gap-2 text-lg">
                  {PLEAD_EMOJIS.map((em, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: 6, opacity: 0 }}
                      animate={{ y: [0, -5, 0], opacity: 1 }}
                      transition={{
                        delay: i * 0.06,
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                    >
                      {em}
                    </motion.span>
                  ))}
                </div>
                {
                  HERO_CONTENT.angryReactions[
                    (angryClicks - 1) % HERO_CONTENT.angryReactions.length
                  ]
                }
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={handleAccept}
            className="mt-8 inline-flex items-center gap-1.5 text-xs font-medium text-[#563B50]/65 transition hover:text-[#563B50] dark:text-[#FFD6E7]/65 dark:hover:text-[#FFD6E7]"
          >
            <span>Scroll or tap Okay to read my heart</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
