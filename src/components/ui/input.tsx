"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Check, Eye, EyeOff } from "lucide-react";
import * as Icons from "lucide-react";
import * as React from "react";

import { cn, getInputSpacing } from "@/lib/utils";

import { Label } from "./label";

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
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  description?: string;
  helperText?: string;
  fieldDescription?: string;
  iconLeft?: string;
  iconRight?: string;
  label?: string;
  id?: string;
  size?: "default" | "small" | undefined;
  error?: string;
  wrapperClassName?: string;
  showError?: boolean;
  hideCheckmark?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      description,
      fieldDescription,
      iconLeft,
      iconRight,
      label,
      id,
      size,
      type,
      variant,
      error,
      onBlur,
      onChange,
      showError = true,
      wrapperClassName,
      helperText,
      hideCheckmark = false,
      ...props
    },
    ref
  ) => {
    const [passwordVisible, setPasswordVisible] =
      React.useState<boolean>(false);

    const [isBlur, setIsBlur] = React.useState<boolean>(false);

    const fieldValidated =
      !Boolean(error) &&
      Boolean(props.value) &&
      isBlur &&
      type !== "password" &&
      type !== "search" &&
      !hideCheckmark;

    const hasFieldDescription =
      fieldDescription !== "" && fieldDescription ? true : false;

    const handleVisibilityChange = () => {
      setPasswordVisible(!passwordVisible);
    };

    let IconLeft: React.ElementType | undefined;
    if (iconLeft) {
      IconLeft = Icons[iconLeft as keyof object];
    }

    let IconRight: React.ElementType | undefined;
    if (iconRight) {
      IconRight = Icons[iconRight as keyof object];
    }

    variant = Boolean(error) ? "destructive" : variant;

    const handleBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
      if (onBlur) {
        onBlur(e);
      }
      setIsBlur(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e);
      }
      setIsBlur(false);
    };

    return (
      <div
        className={cn(
          "flex w-full flex-col",
          Boolean(label) ? "gap-2" : "",
          wrapperClassName
        )}
      >
        {(label || description) && (
          <div>
            {label && (
              <Label
                htmlFor={id}
                className={cn(
                  "text-pure-black",
                  size === "small"
                    ? "text-sm leading-sm"
                    : "md:loading-base text-sm leading-sm md:text-base"
                )}
              >
                {label}
              </Label>
            )}
            {description && (
              <p className="text-sm leading-sm text-grey-old-500">
                {description}
              </p>
            )}
          </div>
        )}
        <div className="relative">
          {iconLeft && IconLeft !== undefined ? (
            <IconLeft
              color="#98A2B3"
              className={cn(
                "absolute size-5",
                getInputSpacing({
                  type,
                  fieldDescription: hasFieldDescription,
                  fieldValidated,
                  IconRight,
                  IconLeft,
                }).iconLeftClass
              )}
            />
          ) : null}
          <input
            type={
              type === "password"
                ? passwordVisible
                  ? "text"
                  : "password"
                : undefined
            }
            id={id}
            className={cn(
              inputVariants({ variant, size, className }),
              getInputSpacing({
                type,
                fieldDescription: hasFieldDescription,
                fieldValidated,
                IconRight,
                IconLeft,
              }).iconRightInputClass,
              getInputSpacing({
                type,
                fieldDescription: hasFieldDescription,
                fieldValidated,
                IconRight,
                IconLeft,
              }).iconLeftInputClass
            )}
            onChange={handleChange}
            onBlur={handleBlur}
            ref={ref}
            {...props}
          />
          {helperText && (
            <p className="text-sm leading-sm text-grey-old-500">{helperText}</p>
          )}
          {iconRight && IconRight !== undefined ? (
            <IconRight
              color="#98A2B3"
              className={cn(
                "absolute size-5",
                getInputSpacing({
                  type,
                  fieldDescription: hasFieldDescription,
                  fieldValidated,
                  IconRight,
                  IconLeft,
                }).iconRightClass
              )}
            />
          ) : null}
          {fieldValidated ? (
            // TODO: change background color
            <div className="absolute right-4 top-[1.10rem] flex size-5 items-center justify-center rounded-full bg-red-500">
              <Check className="size-3 text-white" />
            </div>
          ) : null}
          {type === "password" ? (
            <button
              className={cn(
                "absolute",
                getInputSpacing({
                  type,
                  fieldDescription: hasFieldDescription,
                  fieldValidated,
                  IconRight,
                  IconLeft,
                }).passwordClass
              )}
              onClick={handleVisibilityChange}
              type="button"
            >
              {passwordVisible ? (
                <EyeOff color="#667085" className="size-5" />
              ) : (
                <Eye color="#667085" className="size-5" />
              )}
            </button>
          ) : null}
          {hasFieldDescription ? (
            <button
              className={cn(
                "absolute right-4 top-[1.30rem]",
                getInputSpacing({
                  type,
                  fieldDescription: hasFieldDescription,
                  fieldValidated,
                  IconRight,
                  IconLeft,
                }).fieldDescriptionClass
              )}
              type="button"
            >
              <Icons.HelpCircle color="#98A2B3" className="size-4" />
            </button>
          ) : null}
          {Boolean(error) && showError && (
            <div className="mt-2 text-sm leading-sm text-error-old-600">
              {error}
            </div>
          )}
        </div>
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
