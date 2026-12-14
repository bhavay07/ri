import React, { useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Heart, Menu, Moon, Sun, VolumeX, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/siteContent";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface NavigationProps {
  activeSection: string;
  isDarkRomantic: boolean;
  onToggleTheme: () => void;
  isMusicOn: boolean;
  onToggleMusic: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  isDarkRomantic,
  onToggleTheme,
  isMusicOn,
  onToggleMusic,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <TooltipProvider delayDuration={180}>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 border-b border-white/60 bg-white/70 px-4 py-3 backdrop-blur-xl sm:px-6 dark:border-[#6e3a56]/60 dark:bg-[#22121e]/80">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-2 rounded-full px-2 py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4AFC4]"
          >
            <motion.span
              animate={{ scale: [1, 1.18, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Heart className="h-5 w-5 fill-[#F46C95] text-[#F46C95]" />
            </motion.span>
            <span className="font-display text-lg font-bold text-[#563B50] sm:text-xl dark:text-[#FFE7F1]">
              {SITE_CONFIG.navBrand}
            </span>
          </button>

          {/* Desktop Links */}
          <nav
            aria-label="Story sections"
            className="hidden items-center gap-1 lg:flex"
          >
            {SITE_CONFIG.navSections.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleNavClick(sec.id)}
                  className={`relative whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-[#563B50] dark:text-white"
                      : "text-[#563B50]/70 hover:text-[#563B50] dark:text-[#FFD6E7]/70 dark:hover:text-[#FFD6E7]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FFD6E7] to-[#E6DDFB] shadow-sm dark:from-[#8c365c] dark:to-[#533575]"
                    />
                  )}
                  {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Music, Theme, Mobile Menu */}
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-label={isMusicOn ? "Pause Choo Lo song" : "Play Choo Lo song"}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition ${
                    isMusicOn
                      ? "border-[#F46C95] bg-[#FFD6E7]/85 text-[#563B50] dark:bg-[#702a49] dark:text-[#FFD6E7]"
                      : "border-[#F8BBD0]/70 bg-white/80 text-[#563B50]/80 hover:bg-[#FFD6E7]/40 dark:border-[#6e3a56] dark:bg-[#2f1829] dark:text-[#FFD6E7]"
                  }`}
                >
                  {isMusicOn ? (
                    <span className="inline-flex items-end gap-0.5 h-3.5" aria-hidden="true">
                      {[0, 0.18, 0.32].map((delay, i) => (
                        <motion.span
                          key={i}
                          animate={{ height: ["35%", "100%", "45%", "90%", "35%"] }}
                          transition={{
                            duration: 0.95,
                            delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="w-[2.5px] rounded-full bg-[#d94d7a] dark:bg-[#FFD6E7]"
                        />
                      ))}
                    </span>
                  ) : (
                    <VolumeX className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">
                    {isMusicOn ? "Choo Lo 🎵" : "Play Song 🎵"}
                  </span>
                </button>
              </TooltipTrigger>
              <TooltipContent>
                {isMusicOn
                  ? "Pause Choo Lo — The Local Train"
                  : "Play Choo Lo — The Local Train"}
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label="Toggle dark-pink romantic theme"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F8BBD0]/70 bg-white/80 text-[#563B50] transition hover:bg-[#FFD6E7]/50 dark:border-[#6e3a56] dark:bg-[#2f1829] dark:text-[#FFD6E7]"
                >
                  {isDarkRomantic ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                {isDarkRomantic ? "Pastel Cream Mode" : "Velvet Rose Mode"}
              </TooltipContent>
            </Tooltip>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F8BBD0]/70 bg-white/80 text-[#563B50] lg:hidden dark:border-[#6e3a56] dark:bg-[#2f1829] dark:text-[#FFD6E7]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="h-1 w-full bg-[#FFD6E7]/30 dark:bg-[#3b1c2f]/60">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
            className="h-full w-full bg-gradient-to-r from-[#F4AFC4] via-[#d95384] to-[#b594eb]"
          />
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="border-b border-[#F8BBD0]/60 bg-[#FFF9F5]/95 px-4 py-4 shadow-romantic backdrop-blur-xl lg:hidden dark:border-[#6e3a56] dark:bg-[#24121f]/95"
            >
              <div className="grid grid-cols-2 gap-2">
                {SITE_CONFIG.navSections.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleNavClick(sec.id)}
                      className={`rounded-2xl px-3 py-2.5 text-left text-sm font-medium transition ${
                        isActive
                          ? "bg-gradient-to-r from-[#FFD6E7] to-[#E6DDFB] text-[#563B50] dark:from-[#8c365c] dark:to-[#533575] dark:text-white"
                          : "bg-white/70 text-[#563B50]/85 dark:bg-[#32192a] dark:text-[#FFD6E7]"
                      }`}
                    >
                      {sec.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </TooltipProvider>
  );
};
