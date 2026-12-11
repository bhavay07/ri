import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type TeddyMood =
  | "holding-heart"
  | "open-arms"
  | "hugging"
  | "celebrating"
  | "shy";

interface TeddyBearProps {
  mood?: TeddyMood;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  onClick?: () => void;
  speechLines?: string[];
}

const SIZE_MAP: Record<NonNullable<TeddyBearProps["size"]>, string> = {
  sm: "w-28 h-28",
  md: "w-40 h-40",
  lg: "w-52 h-52 sm:w-60 sm:h-60",
  xl: "w-64 h-64 sm:w-76 sm:h-76",
};

const DEFAULT_SPEECH = [
  "Maaf kar do na 🥺💗",
  "Bhavay misses u!",
  "Sending pappi 💋✨",
  "Tap again for hug 🧸",
];

export const TeddyBear: React.FC<TeddyBearProps> = ({
  mood = "holding-heart",
  size = "lg",
  className,
  onClick,
  speechLines = DEFAULT_SPEECH,
}) => {
  const [isBlinking, setIsBlinking] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  // Periodic natural eye-blink animation
  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 160);
    }, 3400);
    return () => window.clearInterval(interval);
  }, []);

  const isHugging = mood === "hugging";
  const isOpenArms = mood === "open-arms";
  const isCelebrating = mood === "celebrating";
  const isShy = mood === "shy";

  const handleTap = () => {
    setTapCount((c) => c + 1);
    setShowBubble(true);
    onClick?.();
  };

  useEffect(() => {
    if (!showBubble) return;
    const t = window.setTimeout(() => setShowBubble(false), 2400);
    return () => window.clearTimeout(t);
  }, [showBubble, tapCount]);

  return (
    <motion.div
      onClick={handleTap}
      role="button"
      tabIndex={0}
      aria-label="Cute interactive teddy bear"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleTap();
        }
      }}
      className={cn(
        "relative inline-flex cursor-pointer items-center justify-center select-none focus:outline-none",
        SIZE_MAP[size],
        className
      )}
      animate={
        isCelebrating
          ? { y: [0, -16, 0, -12, 0], rotate: [0, -5, 5, -3, 0] }
          : isHugging
          ? { scale: [1, 1.09, 1.03] }
          : isShy
          ? { rotate: [-3, 3, -3], y: [0, 3, 0] }
          : { y: [0, -9, 0], rotate: [0, 1.2, 0, -1.2, 0] }
      }
      transition={{
        duration: isCelebrating ? 1.3 : isHugging ? 0.55 : 3.8,
        repeat: isHugging ? 0 : Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.93 }}
    >
      {/* Cute Speech Bubble on Tap */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            key={tapCount}
            initial={{ opacity: 0, y: 10, scale: 0.7 }}
            animate={{ opacity: 1, y: -8, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="pointer-events-none absolute -top-6 z-30 whitespace-nowrap rounded-full border border-[#F4AFC4] bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#563B50] shadow-romantic dark:border-[#99476f] dark:bg-[#3a1d31] dark:text-[#FFD6E7]"
          >
            {speechLines[(tapCount - 1) % speechLines.length]}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rising Mini Floating Hearts */}
      <motion.span
        aria-hidden="true"
        animate={{ y: [4, -22], opacity: [0, 0.9, 0], scale: [0.7, 1.1, 0.8] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        className="pointer-events-none absolute -right-1 top-4 z-20 text-base sm:text-lg"
      >
        💗
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={{ y: [6, -20], opacity: [0, 0.85, 0], scale: [0.6, 1, 0.8] }}
        transition={{ duration: 3.1, delay: 1.1, repeat: Infinity, ease: "easeOut" }}
        className="pointer-events-none absolute left-0 top-8 z-20 text-sm sm:text-base"
      >
        ✨
      </motion.span>

      {/* Soft pastel aura behind teddy */}
      <motion.div
        animate={{ scale: [0.95, 1.06, 0.95] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-br from-[#FFD6E7]/80 via-[#F8BBD0]/45 to-[#E6DDFB]/70 blur-2xl"
      />

      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full drop-shadow-[0_14px_24px_rgba(86,59,80,0.18)]"
        aria-hidden="true"
      >
        {/* Left Ear with subtle wiggle */}
        <motion.g
          animate={{ rotate: [0, -4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "78px", originY: "70px" }}
        >
          <circle cx="66" cy="58" r="24" fill="#D9A78B" />
          <circle cx="66" cy="58" r="13" fill="#F8BBD0" />
        </motion.g>

        {/* Right Ear with subtle wiggle */}
        <motion.g
          animate={{ rotate: [0, 4, 0] }}
          transition={{ duration: 2.8, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "162px", originY: "70px" }}
        >
          <circle cx="174" cy="58" r="24" fill="#D9A78B" />
          <circle cx="174" cy="58" r="13" fill="#F8BBD0" />
        </motion.g>

        {/* Tiny cute crown / bow sparkle on top */}
        <path
          d="M120 34L123 41L130 42L124.5 46.5L126 53.5L120 50L114 53.5L115.5 46.5L110 42L117 41L120 34Z"
          fill="#FFD6E7"
          stroke="#F46C95"
          strokeWidth="1.4"
        />

        {/* Legs */}
        <ellipse cx="86" cy="196" rx="22" ry="18" fill="#CE9779" />
        <ellipse cx="86" cy="198" rx="13" ry="10" fill="#F8D8C8" />
        <ellipse cx="154" cy="196" rx="22" ry="18" fill="#CE9779" />
        <ellipse cx="154" cy="198" rx="13" ry="10" fill="#F8D8C8" />

        {/* Body */}
        <ellipse cx="120" cy="158" rx="52" ry="48" fill="#DDA98D" />
        <ellipse cx="120" cy="162" rx="34" ry="33" fill="#FCE5D8" />

        {/* Left Arm */}
        <motion.g
          animate={
            isOpenArms
              ? { rotate: [-34, -40, -34], x: -8, y: -6 }
              : isHugging
              ? { rotate: 30, x: 15, y: -4 }
              : isCelebrating
              ? { rotate: [-48, -62, -48], y: -12 }
              : { rotate: [0, -6, 0] }
          }
          style={{ originX: "78px", originY: "136px" }}
          transition={{
            duration: isHugging ? 0.45 : 2.2,
            repeat: isHugging ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <ellipse
            cx="64"
            cy="148"
            rx="16"
            ry="28"
            transform="rotate(24 64 148)"
            fill="#D49C7E"
          />
          <circle cx="56" cy="164" r="11" fill="#F8D8C8" />
        </motion.g>

        {/* Right Arm */}
        <motion.g
          animate={
            isOpenArms
              ? { rotate: [34, 40, 34], x: 8, y: -6 }
              : isHugging
              ? { rotate: -30, x: -15, y: -4 }
              : isCelebrating
              ? { rotate: [48, 62, 48], y: -12 }
              : { rotate: [0, 6, 0] }
          }
          style={{ originX: "162px", originY: "136px" }}
          transition={{
            duration: isHugging ? 0.45 : 2.2,
            repeat: isHugging ? 0 : Infinity,
            ease: "easeInOut",
          }}
        >
          <ellipse
            cx="176"
            cy="148"
            rx="16"
            ry="28"
            transform="rotate(-24 176 148)"
            fill="#D49C7E"
          />
          <circle cx="184" cy="164" r="11" fill="#F8D8C8" />
        </motion.g>

        {/* Head */}
        <ellipse cx="120" cy="92" rx="58" ry="50" fill="#E3B297" />

        {/* Snout */}
        <ellipse cx="120" cy="106" rx="25" ry="19" fill="#FFF1E8" />
        {/* Cute Nose */}
        <path
          d="M112 98C112 95 128 95 128 98C128 102 123 106 120 106C117 106 112 102 112 98Z"
          fill="#563B50"
        />
        {/* Mouth */}
        {isShy ? (
          <path
            d="M114 114Q120 110 126 114"
            stroke="#563B50"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M111 111Q116 117 120 111Q124 117 129 111"
            stroke="#563B50"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Eyes (Happy arcs, Blinking, or Sparkly open) */}
        {isHugging || isCelebrating || isBlinking ? (
          <>
            <path
              d="M89 86Q96 79 103 86"
              stroke="#563B50"
              strokeWidth="3.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M137 86Q144 79 151 86"
              stroke="#563B50"
              strokeWidth="3.4"
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : (
          <>
            <circle cx="96" cy="86" r="6.8" fill="#563B50" />
            <circle cx="94" cy="83.4" r="2.4" fill="#FFFFFF" />
            <circle cx="98.5" cy="88" r="1.1" fill="#FFFFFF" />
            <circle cx="144" cy="86" r="6.8" fill="#563B50" />
            <circle cx="142" cy="83.4" r="2.4" fill="#FFFFFF" />
            <circle cx="146.5" cy="88" r="1.1" fill="#FFFFFF" />
          </>
        )}

        {/* Eyebrows when shy */}
        {isShy && (
          <>
            <path
              d="M87 74L102 77"
              stroke="#563B50"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M153 74L138 77"
              stroke="#563B50"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Rosy Cheeks pulsing */}
        <motion.ellipse
          cx="78"
          cy="100"
          rx="11"
          ry="6.5"
          fill="#F46C95"
          animate={{ opacity: [0.45, 0.72, 0.45] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <motion.ellipse
          cx="162"
          cy="100"
          rx="11"
          ry="6.5"
          fill="#F46C95"
          animate={{ opacity: [0.45, 0.72, 0.45] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />

        {/* Cute Bowtie */}
        <path
          d="M108 136L120 142L108 148Z"
          fill="#F4AFC4"
          stroke="#563B50"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M132 136L120 142L132 148Z"
          fill="#F4AFC4"
          stroke="#563B50"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="120" cy="142" r="4" fill="#FFD6E7" stroke="#563B50" strokeWidth="1.4" />

        {/* Heart held by teddy */}
        {(mood === "holding-heart" || mood === "shy" || mood === "celebrating") && (
          <motion.g
            animate={{ scale: [1, 1.11, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: "120px", originY: "172px" }}
          >
            <path
              d="M120 192C120 192 92 175 92 158C92 149 99 143 107 143C113 143 118 147 120 151C122 147 127 143 133 143C141 143 148 149 148 158C148 175 120 192 120 192Z"
              fill="#F46C95"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <path
              d="M102 154C103 150 107 148 110 149"
              stroke="#FFD6E7"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </motion.g>
        )}
      </svg>
    </motion.div>
  );
};
