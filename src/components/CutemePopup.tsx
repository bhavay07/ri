import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Music2, Sparkles, Volume2, VolumeX } from "lucide-react";
import { POPUP_CONTENT } from "@/config/siteContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface CutemePopupProps {
  isReady: boolean;
}

/**
 * Opening heart-note popup displaying cuteme-2 with an honest message
 * and looping reel audio that starts with the popup and stops when closed.
 */
export const CutemePopup: React.FC<CutemePopupProps> = ({ isReady }) => {
  const [open, setOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const manuallyPausedRef = useRef(false);

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setIsAudioPlaying(false);
  }, []);

  const startAudio = useCallback(async () => {
    if (typeof window === "undefined") return false;
    if (!audioRef.current) {
      const el = new Audio(POPUP_CONTENT.audioPath);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0.75;
      audioRef.current = el;
    }

    const audio = audioRef.current;
    audio.loop = true;

    try {
      await audio.play();
      setIsAudioPlaying(true);
      setAutoplayBlocked(false);
      return true;
    } catch {
      setIsAudioPlaying(false);
      setAutoplayBlocked(true);
      return false;
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;
    const timer = window.setTimeout(() => {
      manuallyPausedRef.current = false;
      setOpen(true);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [isReady]);

  // Play looping reel audio when popup opens, and stop when it closes
  useEffect(() => {
    if (!open) {
      stopAudio();
      return;
    }

    void startAudio();

    const handleFirstInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-popup-close], [aria-label="Close modal"]')) {
        return;
      }
      if (!manuallyPausedRef.current && audioRef.current?.paused) {
        void startAudio();
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, {
      passive: true,
    });
    window.addEventListener("keydown", handleFirstInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      stopAudio();
    };
  }, [open, startAudio, stopAudio]);

  // Ensure audio stops on unmount
  useEffect(() => {
    return () => {
      stopAudio();
      audioRef.current = null;
    };
  }, [stopAudio]);

  const handleToggleAudio = async () => {
    if (isAudioPlaying) {
      manuallyPausedRef.current = true;
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsAudioPlaying(false);
    } else {
      manuallyPausedRef.current = false;
      await startAudio();
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      stopAudio();
    }
    setOpen(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-md overflow-y-auto border-2 border-[#F8BBD0]/90 bg-gradient-to-br from-[#FFF9F5] via-[#FFF9F5] to-[#FFD6E7]/55 p-5 sm:max-w-lg sm:p-7 dark:border-[#8c4368] dark:from-[#271321] dark:via-[#24121f] dark:to-[#35182c]">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="flex flex-col items-center text-center"
        >
          <Badge variant="rose" className="mb-3 px-3.5 py-1">
            <Sparkles className="h-3.5 w-3.5 text-[#d95384]" />
            <span>{POPUP_CONTENT.badge}</span>
          </Badge>

          <DialogTitle className="font-display text-2xl font-bold text-[#563B50] sm:text-3xl dark:text-[#FFE7F1]">
            {POPUP_CONTENT.title}
          </DialogTitle>

          {/* Audio status / toggle pill */}
          <button
            type="button"
            onClick={handleToggleAudio}
            className={`mt-3 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold shadow-sm transition ${
              isAudioPlaying
                ? "border-[#F46C95]/70 bg-[#FFD6E7]/85 text-[#563B50] dark:border-[#a84b76] dark:bg-[#5e2742] dark:text-[#FFE7F1]"
                : "border-[#F8BBD0] bg-white/85 text-[#b64875] hover:bg-[#FFD6E7]/60 dark:border-[#783c5c] dark:bg-[#311829] dark:text-[#FFD6E7]"
            }`}
          >
            {isAudioPlaying ? (
              <>
                <Music2 className="h-3.5 w-3.5 animate-pulse text-[#d94d7a] dark:text-[#FFD6E7]" />
                <span>Playing reel audio (loop)</span>
                <Volume2 className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span>
                  {autoplayBlocked
                    ? "Tap anywhere to play audio 🔊"
                    : "Play reel audio 🔊"}
                </span>
              </>
            )}
          </button>

          {/* Polaroid-style photo frame for cuteme2 */}
          <div className="relative mt-5 mb-4">
            <div
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-r from-[#FFD6E7]/70 via-[#F4AFC4]/50 to-[#E6DDFB]/70 blur-xl dark:from-[#8c365c]/40 dark:to-[#533575]/40"
              aria-hidden="true"
            />
            <div className="relative -rotate-1 rounded-2xl border border-[#F8BBD0]/80 bg-white p-2.5 pb-4 shadow-romantic-lg dark:border-[#783c5c] dark:bg-[#2c1726]">
              {/* Washi tape accent */}
              <div
                className="relative -mt-4 mb-2 flex justify-center"
                aria-hidden="true"
              >
                <div className="h-3.5 w-20 -rotate-2 rounded-sm bg-gradient-to-r from-[#FFD6E7] via-[#F8BBD0] to-[#E6DDFB] opacity-90 shadow-sm" />
                <span className="absolute -top-1 h-2.5 w-2.5 rounded-full border border-white bg-[#F46C95] shadow" />
              </div>

              <div className="relative h-56 w-48 overflow-hidden rounded-xl bg-[#FFF9F5] sm:h-64 sm:w-56 dark:bg-[#1b0d17]">
                <img
                  src={POPUP_CONTENT.imagePath}
                  alt={POPUP_CONTENT.imageAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <p className="mt-2 font-handwritten text-xl font-semibold text-[#b64875] dark:text-[#FFD6E7]">
                {POPUP_CONTENT.caption}
              </p>
            </div>
          </div>

          <DialogDescription asChild>
            <div className="mt-1 space-y-2.5 rounded-2xl border border-[#F8BBD0]/70 bg-white/80 px-4 py-3.5 text-sm font-medium leading-relaxed text-[#563B50] shadow-sm sm:px-5 sm:text-base dark:border-[#783c5c]/70 dark:bg-[#311829]/85 dark:text-[#FFE7F1]">
              {POPUP_CONTENT.lines.map((line, i) => (
                <p
                  key={i}
                  className={
                    i === POPUP_CONTENT.lines.length - 1
                      ? "font-semibold text-[#b64875] dark:text-[#FFD6E7]"
                      : ""
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </DialogDescription>

          <Button
            type="button"
            variant="romantic"
            size="default"
            data-popup-close="true"
            onClick={() => handleOpenChange(false)}
            className="mt-5 w-full sm:w-auto"
          >
            <Heart className="h-4 w-4 fill-[#d94d7a] text-[#d94d7a] dark:fill-white dark:text-white" />
            <span>{POPUP_CONTENT.closeButton}</span>
          </Button>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};
