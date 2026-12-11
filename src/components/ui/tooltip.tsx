import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export function TooltipContent({
  className,
  sideOffset = 8,
  ...props
}: React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          "z-50 rounded-full border border-[#F8BBD0] bg-[#FFF9F5]/95 px-3.5 py-1.5 text-xs font-medium text-[#563B50] shadow-romantic backdrop-blur-md dark:border-[#8c4368] dark:bg-[#2f1829] dark:text-[#FFD6E7]",
          className
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
