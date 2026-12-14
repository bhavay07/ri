import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Heart, Sparkles, Flower2, Cloud } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface OrnamentConfig {
  id: number;
  left: string;
  top: string;
  size: number;
  kind: "heart" | "sparkle" | "flower" | "butterfly" | "cloud";
  depth: number;
  color: string;
}

const ORNAMENTS: OrnamentConfig[] = [
  { id: 1, left: "5%", top: "9%", size: 24, kind: "heart", depth: -90, color: "#F4AFC4" },
  { id: 2, left: "88%", top: "12%", size: 32, kind: "cloud", depth: -55, color: "#FFFFFF" },
  { id: 3, left: "13%", top: "24%", size: 24, kind: "flower", depth: -120, color: "#F8BBD0" },
  { id: 4, left: "83%", top: "30%", size: 26, kind: "butterfly", depth: -80, color: "#F4AFC4" },
  { id: 5, left: "7%", top: "42%", size: 20, kind: "sparkle", depth: -70, color: "#F46C95" },
  { id: 6, left: "91%", top: "48%", size: 24, kind: "heart", depth: -110, color: "#F8BBD0" },
  { id: 7, left: "11%", top: "61%", size: 24, kind: "butterfly", depth: -95, color: "#D5C6F8" },
  { id: 8, left: "85%", top: "69%", size: 24, kind: "flower", depth: -75, color: "#FFD6E7" },
  { id: 9, left: "6%", top: "79%", size: 30, kind: "cloud", depth: -65, color: "#FFFFFF" },
  { id: 10, left: "89%", top: "86%", size: 22, kind: "sparkle", depth: -100, color: "#E6DDFB" },
  { id: 11, left: "16%", top: "92%", size: 22, kind: "heart", depth: -85, color: "#F4AFC4" },
  { id: 12, left: "77%", top: "19%", size: 18, kind: "sparkle", depth: -95, color: "#F4AFC4" },
];

function ButterflyGlyph({ size, color }: { size: number; color: string }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      animate={{ scaleX: [1, 0.58, 1], y: [0, -4, 0] }}
      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M16 15C13 8 4 6 5 14C6 19 12 19 16 17C20 19 26 19 27 14C28 6 19 8 16 15Z"
        fill={color}
        opacity="0.9"
      />
      <path
        d="M16 17C12 19 8 24 11 26C14 27 15 22 16 18C17 22 18 27 21 26C24 24 20 19 16 17Z"
        fill={color}
        opacity="0.75"
      />
      <line x1="16" y1="11" x2="16" y2="24" stroke="#563B50" strokeWidth="1.4" strokeLinecap="round" />
    </motion.svg>
  );
}

export const FloatingDecorations: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".parallax-ornament");
      items.forEach((el, idx) => {
        const depth = Number(el.dataset.depth || -80);
        gsap.to(el, {
          y: depth,
          rotation: idx % 2 === 0 ? 15 : -15,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.4,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient dreamy pastel blobs */}
      <div className="animate-pulse-soft absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-[#FFD6E7]/50 blur-3xl dark:bg-[#8a2d55]/25" />
      <div className="animate-pulse-soft absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-[#E6DDFB]/60 blur-3xl dark:bg-[#492e70]/25" />
      <div className="animate-pulse-soft absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#F8BBD0]/40 blur-3xl dark:bg-[#78264b]/20" />

      {ORNAMENTS.map((item, idx) => (
        <div
          key={item.id}
          data-depth={item.depth}
          className="parallax-ornament absolute opacity-65 dark:opacity-35"
          style={{ left: item.left, top: item.top }}
        >
          <motion.div
            animate={{
              y: [0, -10 - (idx % 3) * 4, 0],
              x: [0, idx % 2 === 0 ? 7 : -7, 0],
              rotate: [0, idx % 2 === 0 ? 6 : -6, 0],
            }}
            transition={{
              duration: 4.5 + (idx % 4) * 0.9,
              delay: (idx % 5) * 0.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {item.kind === "heart" && (
              <Heart
                style={{ width: item.size, height: item.size, color: item.color }}
                className="fill-current"
              />
            )}
            {item.kind === "sparkle" && (
              <Sparkles
                style={{ width: item.size, height: item.size, color: item.color }}
              />
            )}
            {item.kind === "flower" && (
              <Flower2
                style={{ width: item.size, height: item.size, color: item.color }}
              />
            )}
            {item.kind === "cloud" && (
              <Cloud
                style={{ width: item.size, height: item.size, color: item.color }}
                className="fill-current opacity-80"
              />
            )}
            {item.kind === "butterfly" && (
              <ButterflyGlyph size={item.size} color={item.color} />
            )}
          </motion.div>
        </div>
      ))}
    </div>
  );
};
