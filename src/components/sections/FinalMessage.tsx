import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Heart, RotateCcw } from "lucide-react";
import { FINAL_CONTENT } from "@/config/siteContent";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const PETALS = [
  { id: 1, left: "10%", delay: 0, duration: 7 },
  { id: 2, left: "24%", delay: 1.2, duration: 8.5 },
  { id: 3, left: "42%", delay: 0.5, duration: 6.8 },
  { id: 4, left: "60%", delay: 1.8, duration: 8.2 },
  { id: 5, left: "78%", delay: 0.9, duration: 7.4 },
  { id: 6, left: "90%", delay: 2.1, duration: 9 },
];

export const FinalMessage: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".final-reveal-line", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="final"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-gradient-to-t from-[#FFD6E7]/85 via-[#FFF9F5]/90 to-transparent px-4 py-24 sm:py-32 dark:from-[#3a162d]/95 dark:via-[#24121f]/90"
    >
      {/* Gently drifting petals across full section height */}
      {PETALS.map((p) => (
        <motion.span
          key={p.id}
          aria-hidden="true"
          initial={{ top: "-8%", opacity: 0, rotate: 0 }}
          animate={{
            top: ["-8%", "108%"],
            opacity: [0, 0.85, 0.85, 0],
            rotate: [0, 140, 280],
            x: [0, 22, -16, 12],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="pointer-events-none absolute text-xl select-none"
          style={{ left: p.left }}
        >
          🌸
        </motion.span>
      ))}

      <div className="relative mx-auto max-w-3xl rounded-[2.5rem] border border-white/85 bg-white/80 p-8 text-center shadow-romantic-lg backdrop-blur-2xl sm:p-14 dark:border-[#783c5c] dark:bg-[#2a1625]/85">
        <h2 className="final-reveal-line font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
          {FINAL_CONTENT.heading}
        </h2>

        <div className="mt-8 space-y-4 text-base leading-relaxed text-[#563B50]/90 sm:text-lg sm:leading-8 dark:text-[#FFE7F1]/90">
          {FINAL_CONTENT.paragraphs.map((line, i) => (
            <p key={i} className="final-reveal-line">
              {line}
            </p>
          ))}
        </div>

        <div className="final-reveal-line mt-10 space-y-1 font-handwritten text-3xl font-semibold text-[#b64875] sm:text-4xl dark:text-[#FFD6E7]">
          {FINAL_CONTENT.signatureLines.map((sig, i) => (
            <p key={i}>{sig}</p>
          ))}
        </div>

        {/* Animated Beating Heart Finale */}
        <div className="final-reveal-line mt-8 flex flex-col items-center gap-6">
          <div className="relative flex items-center justify-center">
            <motion.span
              animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              aria-hidden="true"
              className="pointer-events-none absolute h-16 w-16 rounded-full border-2 border-[#F46C95]/70"
            />
            <motion.div
              animate={{ scale: [1, 1.18, 1, 1.14, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD6E7] to-[#F4AFC4] shadow-romantic dark:from-[#6b2646] dark:to-[#a84b76]"
            >
              <Heart className="h-8 w-8 fill-[#e6497b] text-[#e6497b] dark:fill-[#FFD6E7] dark:text-[#FFD6E7]" />
            </motion.div>
          </div>

          <Button variant="blush" size="sm" onClick={scrollToTop}>
            <RotateCcw className="h-4 w-4" />
            <span>Read again from the start 💗</span>
          </Button>
        </div>
      </div>
    </section>
  );
};
