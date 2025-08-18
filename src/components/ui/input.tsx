"use client";

import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

const Input = (props: InputProps) => {
  const { className: classNameProp, ...rest } = props;
  return (
    <div className={cn("flex w-full flex-col")}>
      <div className="relative">
        <input
          type="text"
          className={cn(
            "flex w-full gap-4 rounded-lg border bg-white text-base text-grey-old-900 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-old-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:border-grey-old-50 disabled:bg-grey-50 disabled:text-button-disabled-text disabled:opacity-50 border-grey-300 hover:border-grey-400 focus-visible:border-red-600 focus-visible:shadow-[0px_0px_0px_4px_rgb(255,236,232,1)] focus-visible:ring-red-600",
            "h-12 rounded-full bg-grey-old-100 pl-12 placeholder:text-base placeholder:text-grey-old-500 lg:pl-12",
            "pr-12",
            classNameProp,
          )}
          {...rest}
        />
      </div>
    </div>
  );
};

Input.displayName = "Input";

export { Input };
