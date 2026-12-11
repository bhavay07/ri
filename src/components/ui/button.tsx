import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4AFC4] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        romantic:
          "bg-gradient-to-r from-[#F4AFC4] via-[#F8BBD0] to-[#E6DDFB] text-[#563B50] shadow-romantic hover:shadow-romantic-lg hover:brightness-[1.03] border border-white/70 dark:from-[#d96a95] dark:via-[#c85a86] dark:to-[#8b63b8] dark:text-white dark:border-white/20",
        blush:
          "bg-white/85 backdrop-blur-md text-[#563B50] border border-[#F8BBD0] shadow-glass hover:bg-[#FFD6E7]/60 dark:bg-[#2f1a29]/85 dark:text-[#FFE7F1] dark:border-[#944d6e] dark:hover:bg-[#49253d]",
        lavender:
          "bg-[#E6DDFB]/80 text-[#563B50] border border-[#d6c8f7] shadow-sm hover:bg-[#E6DDFB] dark:bg-[#3f2c56] dark:text-[#f2e8ff] dark:border-[#634886]",
        ghost:
          "text-[#563B50] hover:bg-[#FFD6E7]/45 dark:text-[#FFE7F1] dark:hover:bg-[#49253d]/50",
        outline:
          "border-2 border-[#F4AFC4]/80 bg-transparent text-[#563B50] hover:bg-[#FFD6E7]/35 dark:text-[#FFE7F1] dark:border-[#c85a86]",
      },
      size: {
        default: "h-11 px-6 py-2.5 text-sm sm:text-base",
        sm: "h-9 px-4 text-xs sm:text-sm",
        lg: "h-13 px-8 py-3.5 text-base sm:text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "romantic",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
