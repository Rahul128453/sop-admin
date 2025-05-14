"use client";

import { Content, Overlay, Portal, Root, Title } from "@radix-ui/react-dialog";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

const Dialog = Root;
const DialogPortal = Portal;

const DialogOverlay = forwardRef<
  ElementRef<typeof Overlay>,
  ComponentPropsWithoutRef<typeof Overlay>
>(({ className, ...props }, ref) => (
  <Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = Overlay.displayName;

interface IDialogContent extends ComponentPropsWithoutRef<typeof Content> {}

const DialogContent = forwardRef<ElementRef<typeof Content>, IDialogContent>(
  ({ className, children, ...props }, ref) => (
    <DialogPortal>
      <DialogOverlay className="" />
      <Content
        ref={ref}
        className={cn(
          "fixed left-1/2 z-50 grid h-[396px] w-full max-w-lg -translate-x-1/2 transform bg-background shadow-lg duration-200 sm:h-fit",
          "bottom-0 sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:transform sm:rounded-lg",
          className,
        )}
        {...props}
      >
        {children}
      </Content>
    </DialogPortal>
  ),
);
DialogContent.displayName = Content.displayName;

const DialogTitle = forwardRef<
  ElementRef<typeof Title>,
  ComponentPropsWithoutRef<typeof Title>
>(({ className, ...props }, ref) => (
  <Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = Title.displayName;

export { Dialog, DialogContent, DialogOverlay, DialogPortal, DialogTitle };
