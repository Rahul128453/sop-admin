import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-grey-300",
  {
    variants: {
      variant: {
        primary:
          "bg-blue-600 text-white hover:bg-blue-700 focus-visible:shadow-[0px_0px_0px_4px_rgb(215,232,255,1)] disabled:bg-grey-50",
        secondary:
          "border border-grey-300 bg-white text-grey-600 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] hover:bg-grey-50 hover:text-grey-700 focus-visible:shadow-[0px_0px_0px_4px_rgb(244,244,245,1)] disabled:border-grey-200 disabled:bg-white",
        textGrey: "text-grey-600 disabled:bg-grey-50",
      },
      size: {
        md: "h-10 gap-1 px-4 py-2 text-base [&:has(~svg)]:pr-11 [&>svg]:top-[0.6rem] [&>svg]:size-4",
      },
      radius: {
        round: "rounded",
        full: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      radius: "round",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size, radius, ...props }, ref) => {
    const Comp = "button";

    return (
      <Comp
        className={cn(
          buttonVariants({
            variant,
            size,
            radius,
            className,
          }),
        )}
        ref={ref}
        {...props}
      >
        {props.children}
      </Comp>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
