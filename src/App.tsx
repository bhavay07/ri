import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

import { SITE_CONFIG } from "@/config/siteContent";
import { ambientAudio } from "@/utils/ambientAudio";
import { FloatingDecorations } from "@/components/FloatingDecorations";
import { Navigation } from "@/components/Navigation";
import { LoadingScreen } from "@/components/LoadingScreen";
import { HeartCursor } from "@/components/HeartCursor";
import { SurpriseToast } from "@/components/SurpriseToast";
import { CutemePopup } from "@/components/CutemePopup";
import { BackToTopHeart } from "@/components/BackToTopHeart";
import { SectionDivider } from "@/components/SectionDivider";

import { HeroSection } from "@/components/sections/HeroSection";
import { ApologyLetter } from "@/components/sections/ApologyLetter";
import { TrueSoulGallery } from "@/components/sections/TrueSoulGallery";
import { HinglishJokes } from "@/components/sections/HinglishJokes";
import { ReasonsSection } from "@/components/sections/ReasonsSection";
import { VirtualHug } from "@/components/sections/VirtualHug";
import { WishesAndAnviSection } from "@/components/sections/WishesAndAnviSection";
import { ForgivenessSection } from "@/components/sections/ForgivenessSection";
import { MysteryGift } from "@/components/sections/MysteryGift";
import { FinalMessage } from "@/components/sections/FinalMessage";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("hero");
  const [isDarkRomantic, setIsDarkRomantic] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(false);

  // Brief cinematic preloader
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
      window.setTimeout(() => ScrollTrigger.refresh(), 150);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, []);

  // Apply dark-pink romantic theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkRomantic) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkRomantic]);

  // Stop audio on unmount
  useEffect(() => {
    return () => ambientAudio.stop();
  }, []);

  // Active navigation observer
  useEffect(() => {
    const sectionIds = [...SITE_CONFIG.navSections.map((s) => s.id), "final"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleToggleMusic = async () => {
    const playing = await ambientAudio.toggle();
    setIsMusicOn(playing);
  };

  const handleStartSong = () => {
    void ambientAudio.start(true).then((playing) => {
      if (playing) {
        setIsMusicOn(true);
      }
    });
  };

  const handleProceedToLetter = () => {
    handleStartSong();
    scrollToSection("letter");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="paper-texture relative min-h-screen w-full overflow-x-hidden bg-[#FFF9F5] text-[#563B50] transition-colors duration-500 dark:bg-[#22121e] dark:text-[#FFE7F1]">
        <LoadingScreen isVisible={loading} />
        <HeartCursor />
        <FloatingDecorations />

        <Navigation
          activeSection={activeSection}
          isDarkRomantic={isDarkRomantic}
          onToggleTheme={() => setIsDarkRomantic((d) => !d)}
          isMusicOn={isMusicOn}
          onToggleMusic={handleToggleMusic}
          onNavigate={scrollToSection}
        />

        <main className="relative z-10">
          <HeroSection
            onProceedToLetter={handleProceedToLetter}
            onStartSong={handleStartSong}
            isMusicOn={isMusicOn}
            onToggleMusic={handleToggleMusic}
          />

          <SectionDivider label="dil ki baat 💌" />
          <ApologyLetter onStartSong={handleStartSong} />

          <SectionDivider label="sachcha pyaar 🥺💗" />
          <TrueSoulGallery />

          <SectionDivider label="thodi hasi 😂" />
          <HinglishJokes />

          <SectionDivider label="10 reasons 🌸" />
          <ReasonsSection />

          <SectionDivider label="ek jaadu ki jhappi 🧸" />
          <VirtualHug />

          <SectionDivider label="11:11 wishes & Anvi ✨" />
          <WishesAndAnviSection
            onProceedToForgiveness={() => scrollToSection("forgiveness")}
          />

          <SectionDivider label="please? 🥺" />
          <ForgivenessSection
            onSkipToGift={() => scrollToSection("gift")}
          />

          <SectionDivider label="a little surprise 🎀" />
          <MysteryGift />

          <FinalMessage />
        </main>

        <SurpriseToast />
        <CutemePopup isReady={!loading} />
        <BackToTopHeart />
      </div>
    </MotionConfig>
  );
}

export default App;
