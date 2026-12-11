import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";

interface TrailHeart {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface TapBurstParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  emoji: string;
}

const BURST_EMOJIS = ["💗", "✨", "💖", "🌸", "🧸", "💕"];

export const HeartCursor: React.FC = () => {
  const [hoverEnabled, setHoverEnabled] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  const [hearts, setHearts] = useState<TrailHeart[]>([]);
  const [bursts, setBursts] = useState<TapBurstParticle[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    setMotionOk(true);
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setHoverEnabled(canHover);

    let lastTime = 0;

    const handleMove = (e: MouseEvent) => {
      if (!canHover) return;
      const now = Date.now();
      if (now - lastTime < 70) return;
      lastTime = now;

      const id = now + Math.random();
      const size = 10 + Math.floor(Math.random() * 8);

      setHearts((prev) => [...prev.slice(-11), { id, x: e.clientX, y: e.clientY, size }]);
      window.setTimeout(() => {
        setHearts((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const batch = Date.now();
      const particles: TapBurstParticle[] = Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 26 + Math.random() * 24;
        return {
          id: batch + i + Math.random(),
          x: e.clientX,
          y: e.clientY,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 14,
          emoji: BURST_EMOJIS[i % BURST_EMOJIS.length],
        };
      });

      setBursts((prev) => [...prev.slice(-18), ...particles]);
      window.setTimeout(() => {
        const ids = new Set(particles.map((p) => p.id));
        setBursts((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 720);
    };

    if (canHover) {
      window.addEventListener("mousemove", handleMove, { passive: true });
    }
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  if (!motionOk) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {hoverEnabled && (
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0.88, scale: 0.7, x: h.x - h.size / 2, y: h.y - h.size / 2 }}
              animate={{ opacity: 0, scale: 1.35, y: h.y - 36 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute"
            >
              <Heart
                style={{ width: h.size, height: h.size }}
                className="fill-[#F46C95]/85 text-[#F46C95]"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      )}

      <AnimatePresence>
        {bursts.map((b) => (
          <motion.span
            key={b.id}
            initial={{ opacity: 0.95, scale: 0.4, x: b.x - 8, y: b.y - 8 }}
            animate={{
              opacity: 0,
              scale: 1.15,
              x: b.x - 8 + b.dx,
              y: b.y - 8 + b.dy,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.68, ease: "easeOut" }}
            className="absolute text-sm sm:text-base select-none"
          >
            {b.emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};
