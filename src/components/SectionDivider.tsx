import React from "react";
import { Heart, Sparkles } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface SectionDividerProps {
  label?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ label }) => {
  return (
    <div className="mx-auto my-4 flex w-full max-w-4xl items-center gap-4 px-6 py-4">
      <Separator className="flex-1" />
      <div className="flex items-center gap-2 rounded-full border border-[#F8BBD0]/60 bg-white/75 px-4 py-1.5 text-xs font-medium text-[#563B50]/80 shadow-sm backdrop-blur-md dark:border-[#783c5c] dark:bg-[#2a1625]/80 dark:text-[#FFD6E7]">
        <Heart className="h-3.5 w-3.5 fill-[#F4AFC4] text-[#F4AFC4]" />
        {label && <span className="font-handwritten text-base">{label}</span>}
        <Sparkles className="h-3.5 w-3.5 text-[#b594eb]" />
      </div>
      <Separator className="flex-1" />
    </div>
  );
};
