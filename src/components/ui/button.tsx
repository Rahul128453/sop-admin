import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { LucideProps } from "lucide-react";
import * as React from "react";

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
        link: "cursor-pointer text-blue-700 underline",
      },
      size: {
        sm: "h-7 gap-1 px-2 py-1 text-xs [&:has(~svg)]:pr-8 [&>svg]:right-3.5 [&>svg]:top-[0.45rem] [&>svg]:size-3.5",
        md: "h-10 gap-1 px-4 py-2 text-base [&:has(~svg)]:pr-11 [&>svg]:top-[0.6rem] [&>svg]:size-4",
        lg: "h-12 gap-1.5 px-6 py-2 text-base [&:has(~svg)]:pr-12 [&>svg]:top-[0.9rem] [&>svg]:size-5",
        xl: "h-14 gap-1.5 px-10 py-2 text-base [&:has(~svg)]:pr-12 [&>svg]:top-[1.1rem] [&>svg]:size-5",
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
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  iconRight?: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size,
      radius,
      loading,
      asChild = false,
      iconRight,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const IconRight = iconRight;
    let loadingClass = "";

    if (loading) {
      loadingClass =
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ";
      switch (variant) {
        case "primary":
          loadingClass += "bg-blue-50 text-blue-700 pointer-events-none";
          break;
        case "secondary":
          loadingClass += "pointer-events-none";
          break;
        default:
          loadingClass += "";
      }
    }

    return (
      <Comp
        className={cn(
          buttonVariants({
            variant,
            size,
            radius,
            className,
          }),
          loadingClass,
          iconRight && !loading && "gap-2",
        )}
        ref={ref}
        {...props}
      >
        {loading ? (
          <div className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              className="animate-spin"
            >
              <path
                d="M7.00008 1.16699V3.50033M7.00008 10.5003V12.8337M2.87591 2.87616L4.52674 4.52699M9.47341 9.47366L11.1242 11.1245M1.16675 7.00033H3.50008M10.5001 7.00033H12.8334M2.87591 11.1245L4.52674 9.47366M9.47341 4.52699L11.1242 2.87616"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-current">Loading</span>
          </div>
        ) : (
          <>
            {props.children}
            {IconRight && !loading && (
              <IconRight
                color="rgb(71, 84, 103)"
                className="size-4"
              ></IconRight>
            )}
          </>
        )}
      </Comp>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
