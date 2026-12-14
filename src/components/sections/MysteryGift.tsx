import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Sparkles, Heart, CheckCircle2, Ticket } from "lucide-react";
import { GIFT_CONTENT } from "@/config/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

export const MysteryGift: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [opened, setOpened] = useState(false);
  const [openingAnim, setOpeningAnim] = useState(false);
  const [claimedIds, setClaimedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".gift-gsap-stage", {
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

  const handleOpenGift = () => {
    if (opened || openingAnim) return;
    setOpeningAnim(true);
    window.setTimeout(() => {
      setOpened(true);
      setOpeningAnim(false);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        confetti({
          particleCount: 55,
          spread: 75,
          origin: { y: 0.65 },
          colors: ["#FFD6E7", "#F8BBD0", "#E6DDFB", "#F46C95"],
        });
      }
    }, 680);
  };

  const handleClaimCoupon = (couponId: string) => {
    if (claimedIds[couponId]) return;
    setClaimedIds((prev) => ({ ...prev, [couponId]: true }));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      confetti({
        particleCount: 30,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#FFD6E7", "#F8BBD0", "#E6DDFB", "#F46C95"],
      });
    }
  };

  return (
    <section
      id="gift"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-4xl px-4 py-16 sm:py-24"
    >
      <div className="gift-gsap-stage text-center">
        <Badge variant="rose" className="mb-3">
          <Gift className="h-3.5 w-3.5" />
          <span>The Mystery Gift</span>
        </Badge>
        <h2 className="font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
          {GIFT_CONTENT.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-base text-[#563B50]/80 dark:text-[#FFE7F1]/80">
          {GIFT_CONTENT.subtitle}
        </p>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="wrapped-gift"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.08 }}
                transition={{ duration: 0.45 }}
                className="mx-auto flex max-w-md flex-col items-center"
              >
                {/* Illustrated Gift Box with Ribbon */}
                <motion.button
                  type="button"
                  onClick={handleOpenGift}
                  aria-label="Open mystery gift"
                  whileHover={{ scale: 1.06, rotate: [-2, 2, -2, 0] }}
                  whileTap={{ scale: 0.95 }}
                  animate={
                    openingAnim
                      ? { scale: [1, 1.15, 0.94], rotate: [0, -8, 8, 0] }
                      : { y: [0, -9, 0], rotate: [0, -1.5, 1.5, 0] }
                  }
                  transition={
                    openingAnim
                      ? { duration: 0.62 }
                      : { duration: 3.1, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="group relative cursor-pointer focus:outline-none"
                >
                  <motion.div
                    animate={
                      openingAnim
                        ? { scale: [1, 1.45], opacity: [0.9, 0.2] }
                        : { scale: [0.96, 1.06, 0.96], opacity: [0.65, 0.9, 0.65] }
                    }
                    transition={
                      openingAnim
                        ? { duration: 0.6 }
                        : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="absolute -inset-6 rounded-full bg-gradient-to-r from-[#FFD6E7]/75 via-[#F4AFC4]/55 to-[#E6DDFB]/75 blur-2xl"
                  />

                  {/* Twinkling stars around gift */}
                  <motion.span
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="pointer-events-none absolute -left-8 top-4 text-xl"
                  >
                    ✨
                  </motion.span>
                  <motion.span
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.8, delay: 0.9, repeat: Infinity }}
                    className="pointer-events-none absolute -right-8 top-8 text-xl"
                  >
                    🎀
                  </motion.span>

                  <div className="relative flex flex-col items-center">
                    {/* Ribbon Bow */}
                    <motion.div
                      animate={
                        openingAnim
                          ? { y: -36, scale: 1.25, opacity: 0 }
                          : { y: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.45 }}
                      className="relative z-20 -mb-2 flex items-center justify-center"
                    >
                      <div className="h-9 w-12 -rotate-12 rounded-full border-4 border-[#d95384] bg-[#FFD6E7]" />
                      <div className="z-10 -mx-2 h-6 w-6 rounded-full bg-[#d95384] shadow" />
                      <div className="h-9 w-12 rotate-12 rounded-full border-4 border-[#d95384] bg-[#FFD6E7]" />
                    </motion.div>

                    {/* Gift Lid */}
                    <motion.div
                      animate={
                        openingAnim
                          ? { y: -48, rotate: -14, opacity: 0 }
                          : { y: 0, rotate: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.52 }}
                      className="relative z-10 h-11 w-56 rounded-2xl border-2 border-white/85 bg-gradient-to-r from-[#F4AFC4] via-[#F8BBD0] to-[#F4AFC4] shadow-md"
                    >
                      <div className="mx-auto h-full w-8 bg-[#d95384]/85" />
                    </motion.div>

                    {/* Gift Base */}
                    <div className="relative h-40 w-48 rounded-b-3xl border-2 border-white/85 bg-gradient-to-b from-[#FFD6E7] to-[#E6DDFB] shadow-romantic-lg dark:from-[#5e2742] dark:to-[#3f2c56]">
                      <div className="mx-auto h-full w-8 bg-[#d95384]/85" />
                      <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-[#d95384]/80" />
                      <Sparkles className="absolute right-4 top-4 h-5 w-5 text-white drop-shadow" />
                      <Heart className="absolute bottom-4 left-4 h-5 w-5 fill-white/85 text-white drop-shadow" />
                    </div>
                  </div>
                </motion.button>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8"
                >
                  <Button
                    size="lg"
                    variant="romantic"
                    onClick={handleOpenGift}
                    disabled={openingAnim}
                  >
                    {GIFT_CONTENT.buttonLabel}
                  </Button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="gift-revealed"
                initial={{ opacity: 0, y: 32, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 170, damping: 18 }}
                className="mx-auto max-w-2xl text-left"
              >
                <Card className="relative overflow-hidden border-2 border-[#F4AFC4] bg-[#FFF9F5]/95 shadow-romantic-lg dark:border-[#a84b76] dark:bg-[#2a1524]/95">
                  <div className="h-2.5 w-full bg-gradient-to-r from-[#F4AFC4] via-[#E6DDFB] to-[#FFD6E7]" />
                  <CardContent className="p-6 sm:p-10">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-handwritten text-3xl font-bold text-[#b64875] dark:text-[#FFD6E7]">
                        {GIFT_CONTENT.messageHeading}
                      </span>
                      <motion.span
                        animate={{ rotate: [0, 14, -14, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="text-3xl"
                      >
                        🎀
                      </motion.span>
                    </div>

                    <div className="space-y-4 text-base leading-relaxed text-[#563B50]/90 sm:text-lg dark:text-[#FFE7F1]/90">
                      {GIFT_CONTENT.paragraphs.map((line, idx) => (
                        <motion.p
                          key={idx}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 * idx }}
                          className={
                            idx === GIFT_CONTENT.paragraphs.length - 1
                              ? "pt-2 font-semibold text-[#b64875] dark:text-[#F8BBD0]"
                              : ""
                          }
                        >
                          {line}
                        </motion.p>
                      ))}
                    </div>

                    {/* Interactive Claimable Love & Peace Treaty Coupons */}
                    <div className="mt-8 border-t border-[#F8BBD0]/60 pt-6 dark:border-[#783c5c]">
                      <div className="mb-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#b64875] dark:text-[#F8BBD0]">
                          <Ticket className="h-4 w-4" />
                          <span>Ridhi&apos;s VIP Peace Treaty Coupons</span>
                        </span>
                        <Badge variant="lavender" className="text-xs">
                          Claimed: {Object.values(claimedIds).filter(Boolean).length} /{" "}
                          {GIFT_CONTENT.coupons.length}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {GIFT_CONTENT.coupons.map((coupon, idx) => {
                          const isClaimed = !!claimedIds[coupon.id];
                          return (
                            <motion.button
                              key={coupon.id}
                              type="button"
                              onClick={() => handleClaimCoupon(coupon.id)}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.15 + idx * 0.08 }}
                              whileHover={{ scale: isClaimed ? 1 : 1.02, y: isClaimed ? 0 : -2 }}
                              whileTap={{ scale: 0.97 }}
                              className={`flex flex-col justify-between rounded-2xl border-2 border-dashed p-4 text-left transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4AFC4] ${
                                isClaimed
                                  ? "border-[#F46C95] bg-[#FFD6E7]/55 dark:border-[#c95683] dark:bg-[#49223a]/80"
                                  : "border-[#F4AFC4]/90 bg-white/85 hover:border-[#F46C95] hover:bg-[#FFD6E7]/30 dark:border-[#8c4368] dark:bg-[#331a2b]/80"
                              }`}
                            >
                              <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                  <span className="text-2xl">{coupon.emoji}</span>
                                  <span className="rounded-full bg-[#E6DDFB]/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#563B50] dark:bg-[#4c2b59] dark:text-[#FFD6E7]">
                                    {coupon.validity}
                                  </span>
                                </div>
                                <h4 className="font-display text-base font-bold text-[#563B50] dark:text-[#FFE7F1]">
                                  {coupon.title}
                                </h4>
                                <p className="mt-1 text-xs leading-relaxed text-[#563B50]/80 dark:text-[#FFE7F1]/80">
                                  {coupon.subtitle}
                                </p>
                              </div>

                              <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#b64875] dark:text-[#F8BBD0]">
                                {isClaimed ? (
                                  <motion.span
                                    initial={{ scale: 1.65, opacity: 0, rotate: -8 }}
                                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                    transition={{ type: "spring", stiffness: 320, damping: 16 }}
                                    className="inline-flex items-center gap-1.5"
                                  >
                                    <CheckCircle2 className="h-4 w-4 text-[#d94d7a]" />
                                    <span>CLAIMED BY MADAM JI ✓</span>
                                  </motion.span>
                                ) : (
                                  <>
                                    <Sparkles className="h-3.5 w-3.5" />
                                    <span>Tap to claim voucher 💗</span>
                                  </>
                                )}
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
