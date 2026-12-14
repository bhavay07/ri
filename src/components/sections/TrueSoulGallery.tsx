import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Baby,
  HandHeart,
  Pin,
} from "lucide-react";
import { BhavayPhotoItem, TRUE_SOUL_CONTENT } from "@/config/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

gsap.registerPlugin(ScrollTrigger);

type FilterTab = "all" | "sorry" | "childhood";

const POLAROID_TILTS = [
  "-rotate-2",
  "rotate-2",
  "-rotate-1",
  "rotate-3",
  "-rotate-3",
  "rotate-1",
];

const TAPE_GRADIENTS = [
  "from-[#FFD6E7] via-[#F8BBD0] to-[#FFD6E7]",
  "from-[#E6DDFB] via-[#d7c6fa] to-[#E6DDFB]",
  "from-[#FFE5D9] via-[#FFD6E7] to-[#E6DDFB]",
  "from-[#F8BBD0] via-[#FFF9F5] to-[#F4AFC4]",
];

export const TrueSoulGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selected, setSelected] = useState<BhavayPhotoItem | null>(null);
  const [heartCounts, setHeartCounts] = useState<Record<string, number>>({});
  const [popId, setPopId] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".truesoul-gsap-header", {
        y: 28,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const sorryPhotos = TRUE_SOUL_CONTENT.photos.filter(
    (p) => p.category === "sorry"
  );
  const sorryGridPhotos = sorryPhotos.filter((p) => p.id !== "sorry-ridhi");
  const sorryFinalePhoto = sorryPhotos.find((p) => p.id === "sorry-ridhi");

  const childhoodPhotos = TRUE_SOUL_CONTENT.photos.filter(
    (p) => p.category === "childhood"
  );

  const selectedIndex = selected
    ? TRUE_SOUL_CONTENT.photos.findIndex((p) => p.id === selected.id)
    : -1;

  const showPrev = () => {
    if (selectedIndex < 0) return;
    const all = TRUE_SOUL_CONTENT.photos;
    setSelected(all[(selectedIndex - 1 + all.length) % all.length]);
  };

  const showNext = () => {
    if (selectedIndex < 0) return;
    const all = TRUE_SOUL_CONTENT.photos;
    setSelected(all[(selectedIndex + 1) % all.length]);
  };

  const handleHeartClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setHeartCounts((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setPopId(id);
    window.setTimeout(() => {
      setPopId((curr) => (curr === id ? null : curr));
    }, 750);
  };

  const renderPolaroid = (photo: BhavayPhotoItem, index: number) => {
    const count = heartCounts[photo.id] || 0;
    const isPopping = popId === photo.id;
    const tilt = POLAROID_TILTS[index % POLAROID_TILTS.length];
    const tapeGrad = TAPE_GRADIENTS[index % TAPE_GRADIENTS.length];
    const aspectClass =
      photo.orientation === "landscape" ? "aspect-[4/3]" : "aspect-[3/4]";

    return (
      <motion.article
        key={photo.id}
        layout
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{
          type: "spring",
          stiffness: 210,
          damping: 20,
          delay: Math.min((index % 4) * 0.05, 0.2),
        }}
        whileHover={{
          y: -10,
          rotate: 0,
          scale: 1.03,
          zIndex: 20,
        }}
        onClick={() => setSelected(photo)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelected(photo);
          }
        }}
        aria-label={`View polaroid: ${photo.title}`}
        className={`group relative mb-7 break-inside-avoid cursor-pointer rounded-2xl border border-[#F8BBD0]/65 bg-white p-3 pb-5 shadow-[0_14px_32px_rgba(86,59,80,0.14)] transition-shadow hover:shadow-[0_22px_45px_rgba(244,108,149,0.28)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4AFC4] dark:border-[#783c5c] dark:bg-[#2c1726] ${tilt} hover:rotate-0`}
      >
        {/* Washi Tape + Pin Dot */}
        <div className="relative -mt-5 mb-2.5 flex justify-center">
          <div
            className={`h-4 w-20 -rotate-2 rounded-sm bg-gradient-to-r ${tapeGrad} opacity-90 shadow-sm dark:opacity-80`}
            aria-hidden="true"
          />
          <span
            className="absolute -top-1 h-2.5 w-2.5 rounded-full border border-white bg-[#F46C95] shadow"
            aria-hidden="true"
          />
        </div>

        <div
          className={`relative w-full overflow-hidden rounded-lg bg-[#FFF9F5] dark:bg-[#1b0d17] ${aspectClass}`}
        >
          <img
            src={photo.imagePath}
            alt={photo.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#563B50]/45 via-transparent to-transparent p-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#563B50] shadow">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </div>

          <motion.button
            type="button"
            onClick={(e) => handleHeartClick(e, photo.id)}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            aria-label={`Send love to ${photo.title}`}
            className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold text-[#d94d7a] shadow dark:bg-[#3a1d31]/90 dark:text-[#FFD6E7]"
          >
            <Heart className="h-3.5 w-3.5 fill-[#F46C95] text-[#F46C95]" />
            {count > 0 && <span>{count}</span>}
          </motion.button>

          <AnimatePresence>
            {isPopping && (
              <div className="pointer-events-none absolute right-4 top-4 z-20 flex gap-1">
                {["💗", "🥺", "✨"].map((em, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 1, y: 0, scale: 0.5 }}
                    animate={{
                      opacity: 0,
                      y: -32 - i * 6,
                      x: (i - 1) * 12,
                      scale: 1.2,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.68 }}
                    className="text-base"
                  >
                    {em}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3 px-1 text-center">
          <div className="mb-1 flex items-center justify-center gap-1.5">
            <Badge
              variant={photo.category === "sorry" ? "rose" : "lavender"}
              className="px-2.5 py-0.5 text-[10px]"
            >
              {photo.badge}
            </Badge>
          </div>
          <h3 className="font-handwritten text-2xl font-bold leading-tight text-[#563B50] dark:text-[#FFE7F1]">
            {photo.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#563B50]/75 dark:text-[#FFE7F1]/75">
            {photo.caption}
          </p>
        </div>
      </motion.article>
    );
  };

  const tabs: { id: FilterTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "all",
      label: `All ${TRUE_SOUL_CONTENT.photos.length} Polaroids ✨`,
      icon: <Sparkles className="h-4 w-4" />,
    },
    {
      id: "sorry",
      label: `Sorry & At Your Feet 🥺 (${sorryPhotos.length})`,
      icon: <HandHeart className="h-4 w-4" />,
    },
    {
      id: "childhood",
      label: `Cute Baby Bhavay 👶 (${childhoodPhotos.length})`,
      icon: <Baby className="h-4 w-4" />,
    },
  ];

  return (
    <section
      id="truesoul"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:py-24"
    >
      <div className="truesoul-gsap-header mb-10 text-center">
        <Badge variant="rose" className="mb-3 px-4 py-1.5">
          <Heart className="h-3.5 w-3.5 fill-current" />
          <span>{TRUE_SOUL_CONTENT.badge}</span>
        </Badge>

        <h2 className="font-display text-3xl font-bold text-[#563B50] sm:text-4xl md:text-5xl dark:text-[#FFE7F1]">
          {TRUE_SOUL_CONTENT.heading}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#563B50]/85 sm:text-lg dark:text-[#FFE7F1]/85">
          {TRUE_SOUL_CONTENT.subtitle}
        </p>

        {/* Interactive Chapter Tabs */}
        <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#F8BBD0]/80 bg-white/85 p-1.5 shadow-romantic backdrop-blur-xl dark:border-[#783c5c] dark:bg-[#2a1625]/85">
          {tabs.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "text-[#563B50] dark:text-white"
                    : "text-[#563B50]/70 hover:text-[#563B50] dark:text-[#FFD6E7]/70 dark:hover:text-[#FFD6E7]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="truesoul-tab-pill"
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FFD6E7] to-[#E6DDFB] shadow-sm dark:from-[#8c365c] dark:to-[#533575]"
                  />
                )}
                {t.icon}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Board 1: Sorry & At Your Feet Polaroids (Visible in "all" and "sorry") */}
      {(activeTab === "all" || activeTab === "sorry") && (
        <div className="relative mb-12 overflow-hidden rounded-[2.5rem] border-2 border-[#F4AFC4]/85 bg-gradient-to-br from-[#FFD6E7]/60 via-[#FFF9F5]/95 to-[#E6DDFB]/55 p-5 sm:p-8 md:p-10 shadow-romantic-lg backdrop-blur-md dark:border-[#8c4368] dark:from-[#401b31]/80 dark:via-[#261321]/90 dark:to-[#321b2c]/85">
          {/* Decorative corner stickers */}
          <motion.span
            animate={{ rotate: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="pointer-events-none absolute left-4 top-4 hidden text-2xl sm:block select-none"
            aria-hidden="true"
          >
            💌
          </motion.span>
          <motion.span
            animate={{ rotate: [6, -6, 6] }}
            transition={{ duration: 4.2, repeat: Infinity }}
            className="pointer-events-none absolute right-4 top-4 hidden text-2xl sm:block select-none"
            aria-hidden="true"
          >
            🧸
          </motion.span>

          <div className="mb-8 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Pin className="h-4 w-4 text-[#d95384] -rotate-12" />
              <span className="font-handwritten text-2xl font-semibold text-[#b64875] sm:text-3xl dark:text-[#FFD6E7]">
                Live Proof: Sorry Faces, At Your Feet &amp; Always Yours 🙏❤️
              </span>
              <Pin className="h-4 w-4 text-[#d95384] rotate-12" />
            </div>
            <p className="mt-1 text-xs font-medium text-[#563B50]/70 sm:text-sm dark:text-[#FFD6E7]/75">
              Zero ego · 100% dil se maafi · Tap any Polaroid to view up close ✨
            </p>
          </div>

          <div className="columns-1 gap-6 space-y-7 sm:columns-2 lg:columns-3 xl:columns-4">
            <AnimatePresence mode="popLayout">
              {sorryGridPhotos.map((photo, idx) => renderPolaroid(photo, idx))}
            </AnimatePresence>
          </div>

          {/* Grand Finale Spotlight Card at the end: sorry-ridhi.jpeg */}
          {sorryFinalePhoto && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              className="mt-10"
            >
              <div
                onClick={() => setSelected(sorryFinalePhoto)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(sorryFinalePhoto);
                  }
                }}
                aria-label={`View finale polaroid: ${sorryFinalePhoto.title}`}
                className="group relative mx-auto max-w-4xl cursor-pointer overflow-hidden rounded-[2.25rem] border-2 border-[#F46C95]/60 bg-gradient-to-br from-white/95 via-[#FFF9F5]/95 to-[#FFD6E7]/65 p-5 sm:p-8 shadow-[0_24px_60px_-15px_rgba(244,108,149,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-12px_rgba(244,108,149,0.5)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F4AFC4] dark:border-[#a84b76] dark:from-[#36182c]/95 dark:via-[#2a1524]/95 dark:to-[#3f1f35]/95"
              >
                {/* Floating Ambient Sparkles */}
                <motion.span
                  animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="pointer-events-none absolute right-6 top-5 text-2xl select-none"
                  aria-hidden="true"
                >
                  🎀
                </motion.span>

                <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12">
                  {/* Tilted Polaroid Frame */}
                  <div className="md:col-span-5">
                    <motion.div
                      whileHover={{ rotate: 0, scale: 1.03 }}
                      className="relative mx-auto max-w-[270px] -rotate-2 rounded-2xl border border-[#F8BBD0] bg-white p-3 pb-4 shadow-romantic-lg transition-transform duration-300 group-hover:rotate-0 dark:border-[#8c4368] dark:bg-[#2c1726]"
                    >
                      <div className="relative -mt-5 mb-2 flex justify-center">
                        <div className="h-4 w-24 rounded-sm bg-gradient-to-r from-[#F4AFC4] via-[#FFD6E7] to-[#E6DDFB] shadow-sm" />
                        <span className="absolute -top-1 h-2.5 w-2.5 rounded-full border border-white bg-[#F46C95] shadow" />
                      </div>

                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#FFF9F5] dark:bg-[#1b0d17]">
                        <img
                          src={sorryFinalePhoto.imagePath}
                          alt={sorryFinalePhoto.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#563B50]/45 via-transparent to-transparent p-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#563B50] shadow">
                            <Maximize2 className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>

                      <p className="mt-2.5 text-center font-handwritten text-xl font-bold text-[#b64875] dark:text-[#FFD6E7]">
                        {sorryFinalePhoto.note}
                      </p>
                    </motion.div>
                  </div>

                  {/* Heartfelt Spotlight Message */}
                  <div className="space-y-4 text-center md:col-span-7 md:text-left">
                    <Badge variant="rose" className="px-3.5 py-1">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{sorryFinalePhoto.badge}</span>
                    </Badge>

                    <h3 className="font-display text-2xl font-bold text-[#563B50] sm:text-3xl dark:text-[#FFE7F1]">
                      {sorryFinalePhoto.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#563B50]/90 sm:text-base sm:leading-7 dark:text-[#FFE7F1]/90">
                      {sorryFinalePhoto.caption}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2 md:justify-start">
                      <motion.button
                        type="button"
                        onClick={(e) => handleHeartClick(e, sorryFinalePhoto.id)}
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#F46C95]/70 bg-gradient-to-r from-[#FFD6E7] to-[#F8BBD0] px-5 py-2.5 text-sm font-semibold text-[#563B50] shadow-sm transition hover:brightness-105 dark:from-[#8c365c] dark:to-[#6d294a] dark:text-[#FFE7F1]"
                      >
                        <Heart className="h-4 w-4 fill-[#F46C95] text-[#F46C95] dark:fill-[#FFD6E7] dark:text-[#FFD6E7]" />
                        <span>
                          Send Love{" "}
                          {heartCounts[sorryFinalePhoto.id]
                            ? `(${heartCounts[sorryFinalePhoto.id]})`
                            : "💗"}
                        </span>
                      </motion.button>

                      <Button
                        type="button"
                        variant="blush"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelected(sorryFinalePhoto);
                        }}
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>View Full Photo</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Board 2: Childhood Polaroid Collage (Visible in "all" and "childhood") */}
      {(activeTab === "all" || activeTab === "childhood") && (
        <div className="relative rounded-[2.5rem] border-2 border-white/85 bg-gradient-to-br from-[#E6DDFB]/45 via-[#FFF9F5]/85 to-[#FFD6E7]/45 p-5 sm:p-8 md:p-10 shadow-romantic-lg backdrop-blur-md dark:border-[#783c5c]/65 dark:from-[#2b1a38]/75 dark:via-[#261321]/85 dark:to-[#36182c]/70">
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2 text-center">
            <Pin className="h-4 w-4 text-[#b594eb] -rotate-12" />
            <span className="font-handwritten text-2xl font-semibold text-[#b64875] sm:text-3xl dark:text-[#FFD6E7]">
              {TRUE_SOUL_CONTENT.collageNote}
            </span>
            <Pin className="h-4 w-4 text-[#d95384] rotate-12" />
          </div>

          <div className="columns-1 gap-6 space-y-7 sm:columns-2 lg:columns-3 xl:columns-4">
            <AnimatePresence mode="popLayout">
              {childhoodPhotos.map((photo, idx) => renderPolaroid(photo, idx))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Heartfelt True Soul Promise Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-12 max-w-3xl"
      >
        <Card className="border-2 border-[#F4AFC4]/80 bg-gradient-to-br from-[#FFD6E7]/65 via-white/92 to-[#E6DDFB]/65 text-center shadow-romantic-lg dark:border-[#99476f] dark:from-[#3d1d31]/90 dark:via-[#2a1524]/95 dark:to-[#322142]/90">
          <CardContent className="p-6 sm:p-9">
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-sm dark:bg-[#49223a]"
            >
              <Heart className="h-6 w-6 fill-[#F46C95] text-[#F46C95]" />
            </motion.div>
            <h3 className="font-display text-2xl font-bold text-[#563B50] sm:text-3xl dark:text-[#FFE7F1]">
              {TRUE_SOUL_CONTENT.promiseTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#563B50]/90 sm:text-base sm:leading-7 dark:text-[#FFE7F1]/90">
              {TRUE_SOUL_CONTENT.promiseText}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Full-View Lightbox */}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="space-y-4"
            >
              <div className="pr-10">
                <Badge
                  variant={selected.category === "sorry" ? "rose" : "lavender"}
                  className="mb-1"
                >
                  {selected.badge}
                </Badge>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{selected.caption}</DialogDescription>
              </div>

              <div className="relative flex max-h-[66vh] items-center justify-center overflow-hidden rounded-3xl bg-[#FFD6E7]/30 p-2 dark:bg-[#190c16]">
                <img
                  src={selected.imagePath}
                  alt={selected.title}
                  className="max-h-[62vh] w-auto rounded-2xl object-contain"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <Button variant="blush" size="sm" onClick={showPrev}>
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </Button>
                <span className="font-handwritten text-xl text-[#b64875] dark:text-[#FFD6E7]">
                  {selected.note}
                </span>
                <Button variant="blush" size="sm" onClick={showNext}>
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
