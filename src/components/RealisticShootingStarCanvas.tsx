import React, { useEffect, useRef } from "react";

interface RealisticShootingStarCanvasProps {
  /** Incrementing this key launches a new realistic shooting star sequence. */
  triggerKey: number;
}

interface BgStar {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  hue: string;
  hasSpike: boolean;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  width: number;
  alpha: number;
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  age: number;
  maxAge: number;
  warmth: number; // 0 = white-gold, 1 = rose-lavender
}

interface ActiveMeteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  age: number;
  duration: number;
  maxLength: number;
  isSecondary: boolean;
  delay: number;
  trail: TrailPoint[];
  embers: EmberParticle[];
  flarePeak: number;
}

const STAR_COLORS = [
  "255, 250, 240",
  "255, 232, 242",
  "230, 224, 255",
  "255, 244, 214",
];

function createStarfield(width: number, height: number): BgStar[] {
  const count = Math.max(36, Math.min(72, Math.floor((width * height) / 3800)));
  const stars: BgStar[] = [];
  for (let i = 0; i < count; i += 1) {
    const isBright = i % 13 === 0;
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: isBright ? 1.35 + Math.random() * 0.55 : 0.45 + Math.random() * 0.9,
      baseAlpha: isBright ? 0.65 + Math.random() * 0.3 : 0.22 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 1.8,
      hue: STAR_COLORS[i % STAR_COLORS.length],
      hasSpike: isBright,
    });
  }
  return stars;
}

function createMeteor(
  width: number,
  height: number,
  sequence: number,
  isSecondary = false
): ActiveMeteor {
  // Alternate entry direction subtly while keeping natural downward diagonal trajectories
  const fromLeft = sequence % 2 === 1;
  const startX = fromLeft
    ? width * (0.04 + Math.random() * 0.22)
    : width * (0.74 + Math.random() * 0.22);
  const startY = height * (0.03 + Math.random() * 0.16);

  const angleDeg = fromLeft
    ? 22 + Math.random() * 11
    : 180 - (22 + Math.random() * 11);
  const angleRad = (angleDeg * Math.PI) / 180;
  const speed = (isSecondary ? 440 : 620) + Math.random() * 140;

  return {
    x: isSecondary ? startX + (fromLeft ? -24 : 24) : startX,
    y: isSecondary ? startY + 28 : startY,
    vx: Math.cos(angleRad) * speed,
    vy: Math.sin(angleRad) * speed,
    gravity: 34,
    age: 0,
    duration: isSecondary ? 0.85 : 1.18,
    maxLength: isSecondary ? 105 : 190,
    isSecondary,
    delay: isSecondary ? 0.19 : 0,
    trail: [],
    embers: [],
    flarePeak: 0.38 + Math.random() * 0.14,
  };
}

/** Smooth bell-shaped intensity curve mimicking atmospheric ablation entry -> peak flare -> burnout. */
function computeBurnIntensity(progress: number, peak: number): number {
  if (progress <= 0 || progress >= 1) return 0;
  const rise = Math.min(1, progress / peak);
  const fall = Math.max(0, 1 - Math.max(0, progress - peak) / (1 - peak));
  const flare = Math.pow(rise, 0.75) * Math.pow(fall, 1.35);
  return Math.min(1, flare * 1.18);
}

export const RealisticShootingStarCanvas: React.FC<RealisticShootingStarCanvasProps> = ({
  triggerKey,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const meteorsRef = useRef<ActiveMeteor[]>([]);
  const sizeRef = useRef({ width: 520, height: 460, dpr: 1 });
  const starsRef = useRef<BgStar[]>([]);

  // Trigger a primary + subtle secondary meteor whenever triggerKey increments
  useEffect(() => {
    if (triggerKey <= 0) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const { width, height } = sizeRef.current;
    meteorsRef.current.push(createMeteor(width, height, triggerKey, false));
    meteorsRef.current.push(createMeteor(width, height, triggerKey, true));
  }, [triggerKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      sizeRef.current = { width, height, dpr };
      starsRef.current = createStarfield(width, height);
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;
      const elapsedSec = now / 1000;

      const { width, height, dpr } = sizeRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle deep-sky twinkling starfield
      for (const s of starsRef.current) {
        const twinkle = prefersReduced
          ? 1
          : 0.58 + 0.42 * Math.sin(elapsedSec * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (s.hasSpike) {
          const spikeLen = s.radius * 4.5 * twinkle;
          ctx.strokeStyle = `rgba(${s.hue}, ${(alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - spikeLen, s.y);
          ctx.lineTo(s.x + spikeLen, s.y);
          ctx.moveTo(s.x, s.y - spikeLen);
          ctx.lineTo(s.x, s.y + spikeLen);
          ctx.stroke();
        }
      }

      // 2. Update & draw active meteors with additive atmospheric glow
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      const survivingMeteors: ActiveMeteor[] = [];

      for (const m of meteorsRef.current) {
        if (m.delay > 0) {
          m.delay -= dt;
          survivingMeteors.push(m);
          continue;
        }

        m.age += dt;
        const progress = m.age / m.duration;
        const intensity = computeBurnIntensity(progress, m.flarePeak);

        if (progress < 1) {
          // Advance head along ballistic arc
          m.vy += m.gravity * dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;

          // Record persistent ionization trail point
          m.trail.push({
            x: m.x,
            y: m.y,
            age: 0,
            maxAge: m.isSecondary ? 0.34 : 0.56,
            width: (m.isSecondary ? 1.4 : 2.6) * (0.4 + 0.6 * intensity),
            alpha: intensity,
          });

          // Shed ablation sparks & glowing stardust embers
          const spawnCount = m.isSecondary ? 1 : intensity > 0.45 ? 3 : 1;
          for (let i = 0; i < spawnCount; i += 1) {
            if (Math.random() > 0.78) continue;
            const spread = 32;
            m.embers.push({
              x: m.x + (Math.random() - 0.5) * 3,
              y: m.y + (Math.random() - 0.5) * 3,
              vx: m.vx * 0.14 + (Math.random() - 0.5) * spread,
              vy: m.vy * 0.14 + (Math.random() - 0.5) * spread + 10,
              radius: (m.isSecondary ? 0.7 : 1.0) + Math.random() * 1.1,
              age: 0,
              maxAge: 0.35 + Math.random() * 0.45,
              warmth: Math.random(),
            });
          }
        }

        // Age & prune persistent wake trail
        m.trail = m.trail.filter((pt) => {
          pt.age += dt;
          return pt.age < pt.maxAge;
        });

        // Age & update embers
        m.embers = m.embers.filter((e) => {
          e.age += dt;
          e.vx *= 0.96;
          e.vy = e.vy * 0.96 + 18 * dt;
          e.x += e.vx * dt;
          e.y += e.vy * dt;
          return e.age < e.maxAge;
        });

        // Draw lingering ionization wake (segmented smooth taper)
        if (m.trail.length > 1) {
          for (let i = 1; i < m.trail.length; i += 1) {
            const p0 = m.trail[i - 1];
            const p1 = m.trail[i];
            const life = 1 - p1.age / p1.maxAge;
            const segAlpha = Math.pow(life, 1.8) * p1.alpha * (m.isSecondary ? 0.32 : 0.48);
            if (segAlpha <= 0.005) continue;

            ctx.strokeStyle = `rgba(255, 224, 240, ${segAlpha.toFixed(3)})`;
            ctx.lineWidth = Math.max(0.4, p1.width * life * 1.35);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }

        // Draw primary incandescent meteor tail & head while burning
        if (progress < 1 && intensity > 0.02) {
          const speedMag = Math.hypot(m.vx, m.vy) || 1;
          const dirX = m.vx / speedMag;
          const dirY = m.vy / speedMag;
          const tailLen = m.maxLength * (0.45 + 0.55 * intensity);
          const tailX = m.x - dirX * tailLen;
          const tailY = m.y - dirY * tailLen;

          // Subtle atmospheric sky illumination around the bolide at peak flare
          if (!m.isSecondary && intensity > 0.35) {
            const skyGlow = ctx.createRadialGradient(m.x, m.y, 2, m.x, m.y, 110);
            skyGlow.addColorStop(0, `rgba(255, 232, 245, ${(intensity * 0.14).toFixed(3)})`);
            skyGlow.addColorStop(0.5, `rgba(210, 185, 255, ${(intensity * 0.06).toFixed(3)})`);
            skyGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = skyGlow;
            ctx.beginPath();
            ctx.arc(m.x, m.y, 110, 0, Math.PI * 2);
            ctx.fill();
          }

          // Outer ionized plasma envelope
          const outerGrad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
          outerGrad.addColorStop(0, "rgba(230, 210, 255, 0)");
          outerGrad.addColorStop(0.45, `rgba(248, 187, 208, ${(intensity * 0.32).toFixed(3)})`);
          outerGrad.addColorStop(0.85, `rgba(255, 243, 196, ${(intensity * 0.72).toFixed(3)})`);
          outerGrad.addColorStop(1, `rgba(255, 255, 255, ${(intensity * 0.95).toFixed(3)})`);

          ctx.strokeStyle = outerGrad;
          ctx.lineWidth = (m.isSecondary ? 2.6 : 4.5) * (0.5 + 0.5 * intensity);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();

          // Sharp incandescent inner core streak
          const innerGrad = ctx.createLinearGradient(
            m.x - dirX * tailLen * 0.65,
            m.y - dirY * tailLen * 0.65,
            m.x,
            m.y
          );
          innerGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
          innerGrad.addColorStop(0.6, `rgba(255, 250, 230, ${(intensity * 0.85).toFixed(3)})`);
          innerGrad.addColorStop(1, `rgba(255, 255, 255, ${intensity.toFixed(3)})`);

          ctx.strokeStyle = innerGrad;
          ctx.lineWidth = m.isSecondary ? 1.1 : 1.7;
          ctx.beginPath();
          ctx.moveTo(m.x - dirX * tailLen * 0.65, m.y - dirY * tailLen * 0.65);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();

          // Radiant meteor coma (head bloom)
          const comaRadius = (m.isSecondary ? 10 : 18) * (0.65 + 0.55 * intensity);
          const comaGrad = ctx.createRadialGradient(m.x, m.y, 0.5, m.x, m.y, comaRadius);
          comaGrad.addColorStop(0, `rgba(255, 255, 255, ${intensity.toFixed(3)})`);
          comaGrad.addColorStop(0.28, `rgba(255, 244, 214, ${(intensity * 0.85).toFixed(3)})`);
          comaGrad.addColorStop(0.6, `rgba(244, 175, 196, ${(intensity * 0.35).toFixed(3)})`);
          comaGrad.addColorStop(1, "rgba(244, 175, 196, 0)");

          ctx.fillStyle = comaGrad;
          ctx.beginPath();
          ctx.arc(m.x, m.y, comaRadius, 0, Math.PI * 2);
          ctx.fill();

          // Subtle optical diffraction flare at peak brightness
          if (!m.isSecondary && intensity > 0.55) {
            const flareLen = 14 * intensity;
            ctx.strokeStyle = `rgba(255, 255, 255, ${(intensity * 0.48).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(m.x - flareLen, m.y);
            ctx.lineTo(m.x + flareLen, m.y);
            ctx.moveTo(m.x, m.y - flareLen);
            ctx.lineTo(m.x, m.y + flareLen);
            ctx.stroke();
          }
        }

        // Draw cooling stardust embers
        for (const e of m.embers) {
          const life = 1 - e.age / e.maxAge;
          const flicker = 0.65 + 0.35 * Math.sin(e.age * 45);
          const alpha = Math.pow(life, 1.4) * flicker * 0.85;
          const r = e.radius * (0.35 + 0.65 * life);

          ctx.beginPath();
          ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
          ctx.fillStyle =
            e.warmth < 0.55
              ? `rgba(255, 240, 200, ${alpha.toFixed(3)})`
              : `rgba(248, 187, 208, ${alpha.toFixed(3)})`;
          ctx.fill();
        }

        if (progress < 1 || m.trail.length > 0 || m.embers.length > 0) {
          survivingMeteors.push(m);
        }
      }

      meteorsRef.current = survivingMeteors;
      ctx.restore();

      if (!prefersReduced || survivingMeteors.length > 0) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
};
