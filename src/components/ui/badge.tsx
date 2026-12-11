import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium transition-colors border",
  {
    variants: {
      variant: {
        rose: "bg-[#FFD6E7]/85 text-[#563B50] border-[#F4AFC4]/60 dark:bg-[#5e2742] dark:text-[#FFD6E7] dark:border-[#99476f]",
        lavender:
          "bg-[#E6DDFB]/85 text-[#563B50] border-[#d0c1f6] dark:bg-[#3f2c56] dark:text-[#E6DDFB] dark:border-[#6c4f94]",
        cream:
          "bg-[#FFF9F5]/90 text-[#563B50] border-[#F8BBD0]/60 dark:bg-[#361e2e] dark:text-[#FFF9F5] dark:border-[#6e3a56]",
      },
    },
    defaultVariants: {
      variant: "rose",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
