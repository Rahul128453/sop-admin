"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";
import type { ChangeEvent, FocusEvent, InputHTMLAttributes } from "react";
import { forwardRef, useState } from "react";

import { cn, getInputSpacing } from "@/lib/utils";

export const inputVariants = cva(
  "flex w-full gap-4 rounded-lg border bg-white text-base text-grey-old-900 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-old-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:border-grey-old-50 disabled:bg-grey-50 disabled:text-button-disabled-text disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border-grey-300 hover:border-grey-400 focus-visible:border-red-600 focus-visible:shadow-[0px_0px_0px_4px_rgb(255,236,232,1)] focus-visible:ring-red-600",
        destructive:
          "border-error-600 hover:border-error-old-700 focus-visible:border-error-600 focus-visible:shadow-[0px_0px_0px_4px_rgba(254,228,226,1)] focus-visible:ring-error-old-600",
      },
      size: {
        default: "h-14 px-4 py-2",
        small: "h-12 px-4 py-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  hideCheckmark?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      id,
      size,
      type,
      variant,
      onBlur,
      onChange,
      hideCheckmark = false,
      ...props
    },
    ref,
  ) => {
    const [isBlur, setIsBlur] = useState<boolean>(false);

    const fieldValidated =
      Boolean(props.value) && isBlur && type !== "search" && !hideCheckmark;

    const handleBlur = (e: FocusEvent<HTMLInputElement, Element>) => {
      if (onBlur) {
        onBlur(e);
      }
      setIsBlur(true);
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e);
      }
      setIsBlur(false);
    };

    return (
      <div className={cn("flex w-full flex-col")}>
        <div className="relative">
          <input
            type="text"
            id={id}
            className={cn(
              inputVariants({ variant, size, className }),
              getInputSpacing({
                fieldValidated,
              }).iconRightInputClass,
              getInputSpacing({
                fieldValidated,
              }).iconLeftInputClass,
            )}
            onChange={handleChange}
            onBlur={handleBlur}
            ref={ref}
            {...props}
          />
          {fieldValidated ? (
            // TODO: change background color
            <div className="absolute right-4 top-[1.10rem] flex size-5 items-center justify-center rounded-full bg-red-500">
              <Check className="size-3 text-white" />
            </div>
          ) : null}
        </div>
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input };
