"use client";

import {
  Content,
  Header,
  Item,
  Root,
  Trigger,
} from "@radix-ui/react-accordion";
import { ChevronDown, Minus, Plus } from "lucide-react";
import type { ComponentPropsWithoutRef, ElementRef } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

const Accordion = Root;

const AccordionItem = forwardRef<
  ElementRef<typeof Item>,
  ComponentPropsWithoutRef<typeof Item>
>(({ className, ...props }, ref) => (
  <Item
    ref={ref}
    className={cn("border-t border-gray-200", className)}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

interface IAccordionTrigger extends ComponentPropsWithoutRef<typeof Trigger> {
  chevronColor?: string;
  isAccordionIconDefault?: boolean;
}

const AccordionTrigger = forwardRef<
  ElementRef<typeof Trigger>,
  IAccordionTrigger
>(
  (
    {
      className,
      children,
      isAccordionIconDefault = true,
      chevronColor = "rgb(102, 112, 133)",
      ...props
    },
    ref,
  ) => {
    return (
      <Header className="flex">
        <Trigger
          ref={ref}
          className={cn(
            "flex flex-1 items-center justify-between py-4 text-base font-medium leading-base text-grey-old-900 transition-all md:text-xl md:leading-[28px] text-left",
            className,
            isAccordionIconDefault
              ? "[&[data-state=open]>svg]:rotate-180"
              : "[&[data-state=closed]>#minusicon]:hidden [&[data-state=open]>#plusicon]:hidden",
          )}
          {...props}
        >
          {children}
          {isAccordionIconDefault ? (
            <ChevronDown
              color={chevronColor}
              className="size-4 shrink-0 transition-transform duration-200 md:size-5"
            />
          ) : (
            <>
              <Minus
                id="minusicon"
                color="rgb(102, 112, 133)"
                className="size-4 shrink-0 transition-transform duration-200 data-[state=closed]:hidden md:size-5"
              />
              <Plus
                id="plusicon"
                color="rgb(102, 112, 133)"
                className="size-4 shrink-0 transition-transform duration-200 data-[state=open]:hidden md:size-5"
              />
            </>
          )}
        </Trigger>
      </Header>
    );
  },
);
AccordionTrigger.displayName = Trigger.displayName;

const AccordionContent = forwardRef<
  ElementRef<typeof Content>,
  ComponentPropsWithoutRef<typeof Content>
>(({ className, children, ...props }, ref) => (
  <Content
    ref={ref}
    className="overflow-hidden text-sm font-normal leading-sm text-grey-600 transition-all md:text-base md:leading-base"
    {...props}
  >
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </Content>
));

AccordionContent.displayName = Content.displayName;

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
