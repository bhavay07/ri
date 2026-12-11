import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Laugh, Sparkles, RotateCw } from "lucide-react";
import { JOKES_CONTENT } from "@/config/siteContent";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const REACTION_EMOJIS = ["😂", "🤣", "🥹", "💗", "😭", "✨"];

export const HinglishJokes: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [revealedCards, setRevealedCards] = useState<Record<number, boolean>>({});
  const [burstCardId, setBurstCardId] = useState<number | null>(null);
  const [celebratedSmile, setCelebratedSmile] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".joke-card-wrapper", {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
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

  const revealedCount = Object.values(revealedCards).filter(Boolean).length;
  const smileProgress = Math.min(
    100,
    Math.round((revealedCount / JOKES_CONTENT.jokes.length) * 100)
  );

  useEffect(() => {
    if (smileProgress === 100 && !celebratedSmile) {
      setCelebratedSmile(true);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        confetti({
          particleCount: 45,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#FFD6E7", "#F8BBD0", "#E6DDFB", "#F46C95"],
        });
      }
    }
  }, [smileProgress, celebratedSmile]);

  const handleCardJokeClick = (jokeId: number) => {
    setRevealedCards((prev) => ({ ...prev, [jokeId]: !prev[jokeId] }));
    setBurstCardId(jokeId);
    setFeaturedIndex((prev) => (prev + 1) % JOKES_CONTENT.jokes.length);
    window.setTimeout(() => {
      setBurstCardId((curr) => (curr === jokeId ? null : curr));
    }, 950);
  };

  const featuredJoke = JOKES_CONTENT.jokes[featuredIndex];

  return (
    <section
      id="jokes"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:py-24"
    >
      <div className="mb-10 text-center">
        <Badge variant="rose" className="mb-3">
          <Laugh className="h-3.5 w-3.5" />
          <span>Hinglish Comedy Zone</span>
        </Badge>
        <h2 className="font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
          {JOKES_CONTENT.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-[#563B50]/80 sm:text-lg dark:text-[#FFE7F1]/80">
          {JOKES_CONTENT.subtitle}
        </p>

        {/* Cute Ridhi Smile Meter */}
        <div className="mx-auto mt-6 max-w-md rounded-full border border-[#F8BBD0]/80 bg-white/80 p-3 shadow-sm backdrop-blur-md dark:border-[#783c5c] dark:bg-[#2c1726]/85">
          <div className="mb-1.5 flex items-center justify-between px-2 text-xs font-semibold text-[#563B50] dark:text-[#FFD6E7]">
            <span>Ridhi&apos;s Smile Meter 😄💗</span>
            <span>{smileProgress}%</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#FFD6E7]/50 dark:bg-[#422036]">
            <motion.div
              animate={{ width: `${Math.max(12, smileProgress)}%` }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="h-full rounded-full bg-gradient-to-r from-[#F4AFC4] via-[#F46C95] to-[#b594eb]"
            />
          </div>
        </div>
      </div>

      {/* Interactive Rotating Spotlight Deck */}
      <div className="mx-auto mb-12 max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={featuredJoke.id}
            initial={{ opacity: 0, rotate: -2.5, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, rotate: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 2.5, y: -14, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 230, damping: 19 }}
          >
            <Card className="border-2 border-[#F4AFC4]/80 bg-gradient-to-br from-white/95 via-[#FFF9F5]/95 to-[#FFD6E7]/55 shadow-romantic-lg dark:border-[#99476f] dark:from-[#33192c]/95 dark:to-[#241320]/95">
              <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                <div className="flex items-center gap-3">
                  <motion.span
                    animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                    className="text-3xl"
                  >
                    {featuredJoke.emoji}
                  </motion.span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#b64875] dark:text-[#F8BBD0]">
                      Spotlight Joke #{featuredJoke.id}
                    </p>
                    <CardTitle>{featuredJoke.title}</CardTitle>
                  </div>
                </div>
                <Badge variant="lavender">{featuredJoke.tag}</Badge>
              </CardHeader>

              <CardContent className="pt-3">
                <p className="whitespace-pre-line text-base leading-relaxed text-[#563B50]/90 sm:text-lg dark:text-[#FFE7F1]/90">
                  {featuredJoke.body}
                </p>
                <div className="mt-4 rounded-2xl bg-[#E6DDFB]/65 px-4 py-2.5 text-sm font-medium text-[#563B50] dark:bg-[#3f2c56]/75 dark:text-[#f2e8ff]">
                  {featuredJoke.bonusPunchline}
                </div>
              </CardContent>

              <CardFooter className="justify-between pt-2">
                <span className="font-handwritten text-xl text-[#563B50]/75 dark:text-[#FFD6E7]/80">
                  Tap next for more bakchodi →
                </span>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.94 }}>
                  <Button
                    variant="romantic"
                    size="sm"
                    onClick={() =>
                      setFeaturedIndex(
                        (prev) => (prev + 1) % JOKES_CONTENT.jokes.length
                      )
                    }
                  >
                    <RotateCw className="h-4 w-4" />
                    <span>{JOKES_CONTENT.buttonLabel}</span>
                  </Button>
                </motion.div>
              </CardFooter>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* All 7 Animated Joke Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {JOKES_CONTENT.jokes.map((joke, index) => {
          const isRevealed = !!revealedCards[joke.id];
          const isBursting = burstCardId === joke.id;

          return (
            <div key={joke.id} className="joke-card-wrapper">
              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.015,
                  rotate: index % 2 === 0 ? 1.2 : -1.2,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="relative h-full"
              >
                {/* Emoji Reaction Burst */}
                <AnimatePresence>
                  {isBursting && (
                    <div className="pointer-events-none absolute inset-x-0 -top-4 z-20 flex justify-center gap-2">
                      {REACTION_EMOJIS.map((em, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 1, y: 14, scale: 0.4 }}
                          animate={{
                            opacity: 0,
                            y: -48 - (i % 3) * 10,
                            x: (i - 2.5) * 18,
                            rotate: (i - 2) * 20,
                            scale: 1.35,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.82, ease: "easeOut" }}
                          className="text-xl"
                        >
                          {em}
                        </motion.span>
                      ))}
                    </div>
                  )}
                </AnimatePresence>

                <Card className="flex h-full flex-col justify-between border-2 border-[#F8BBD0]/75 hover:border-[#F4AFC4] hover:shadow-romantic-lg">
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <Badge variant={index % 2 === 0 ? "rose" : "lavender"}>
                        {joke.tag}
                      </Badge>
                      <motion.span
                        whileHover={{ rotate: [0, -15, 15, 0], scale: 1.2 }}
                        className="cursor-default text-2xl"
                      >
                        {joke.emoji}
                      </motion.span>
                    </div>
                    <CardTitle className="text-xl">
                      Joke {joke.id} — {joke.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex-1">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-[#563B50]/85 sm:text-base dark:text-[#FFE7F1]/85">
                      {joke.body}
                    </p>

                    <AnimatePresence>
                      {isRevealed && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0, scale: 0.96 }}
                          animate={{ opacity: 1, height: "auto", marginTop: 14, scale: 1 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ type: "spring", stiffness: 240, damping: 20 }}
                          className="overflow-hidden rounded-2xl border border-[#F4AFC4]/60 bg-[#FFD6E7]/55 px-3.5 py-2.5 text-xs font-medium text-[#563B50] sm:text-sm dark:border-[#99476f] dark:bg-[#49223a]/80 dark:text-[#FFD6E7]"
                        >
                          <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-[#d95384]" />
                          {joke.bonusPunchline}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>

                  <CardFooter className="pt-3">
                    <motion.div
                      whileTap={{ scale: 0.95 }}
                      className="w-full"
                    >
                      <Button
                        variant="blush"
                        size="sm"
                        onClick={() => handleCardJokeClick(joke.id)}
                        className="w-full"
                      >
                        {JOKES_CONTENT.buttonLabel}
                      </Button>
                    </motion.div>
                  </CardFooter>
                </Card>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
