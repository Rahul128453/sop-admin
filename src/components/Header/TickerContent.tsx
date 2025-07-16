"use client";

import Image from "next/image";
import React from "react";

import { useTicker } from "@/hooks/useTicker";
import { cn } from "@/lib/utils";

interface TickerContentProps {
  topBarContent: Array<{
    topLabel: string;
    topImageUrl?: string;
    shouldShowOnMobile?: boolean;
  }>;
  speed?: number;
  enableSwitchingOnMobile?: boolean;
}

// Reusable component for individual ticker items
const TickerItem: React.FC<{
  content: {
    topLabel: string;
    topImageUrl?: string;
    shouldShowOnMobile?: boolean;
  };
  className?: string;
}> = ({ content, className }) => (
  <div className={cn("flex items-center gap-2", className)}>
    <Image
      height={18}
      width={16}
      src={content.topImageUrl || ""}
      alt="info icon"
      className="shrink-0"
      priority
      fetchPriority="high"
    />
    <p className="text-xs-plus leading-[22.1px] text-white">
      {content.topLabel}
    </p>
  </div>
);

const DesktopTicker: React.FC<{
  topBarContent: TickerContentProps["topBarContent"];
}> = ({ topBarContent }) => (
  <div className="hidden lg:flex lg:gap-20">
    {topBarContent?.map((content) => (
      <TickerItem
        key={content.topLabel}
        content={content}
        className={content.shouldShowOnMobile !== false ? "" : "hidden lg:flex"}
      />
    ))}
  </div>
);

const MobileStaticTicker: React.FC<{
  content: TickerContentProps["topBarContent"][0];
}> = ({ content }) => (
  <div className="lg:hidden flex items-center gap-2 justify-center">
    <TickerItem content={content} className="whitespace-nowrap" />
  </div>
);

const MobileAnimatedTicker: React.FC<{
  currentItem: TickerContentProps["topBarContent"][0] | undefined;
  isTransitioning: boolean;
}> = ({ currentItem, isTransitioning }) => (
  <div className="lg:hidden relative overflow-hidden w-full h-10 flex items-center justify-center">
    <div
      className="flex items-center gap-2 transition-opacity duration-500 ease-in-out absolute inset-0 justify-center"
      style={{
        opacity: isTransitioning ? 0 : 1,
      }}
    >
      <TickerItem
        content={currentItem || { topLabel: "", topImageUrl: "" }}
        className="whitespace-nowrap"
      />
    </div>
  </div>
);

const TickerContent: React.FC<TickerContentProps> = ({
  topBarContent,
  speed,
  enableSwitchingOnMobile = true,
}) => {
  // Treat undefined and null as false for enableSwitchingOnMobile
  const isSwitchingEnabled = enableSwitchingOnMobile === true;

  // Ensure speed is always a valid number (default to 2400 if null/undefined/NaN)
  const effectiveSpeed =
    typeof speed === "number" && !isNaN(speed) ? speed : 2400;

  // Filter items for mobile display
  const mobileTickerItems =
    topBarContent?.filter((item) => item.shouldShowOnMobile !== false) || [];

  const { currentItem, isTransitioning } = useTicker({
    items: mobileTickerItems,
    speed: effectiveSpeed,
  });

  // Early return if no content
  if (!topBarContent?.length) return null;

  // Desktop: Always show all items
  // Mobile: Only animate if enabled and more than 1 item
  if (!isSwitchingEnabled || mobileTickerItems.length <= 1) {
    return (
      <>
        <DesktopTicker topBarContent={topBarContent} />
        {mobileTickerItems[0] && (
          <MobileStaticTicker content={mobileTickerItems[0]} />
        )}
      </>
    );
  }

  return (
    <>
      <DesktopTicker topBarContent={topBarContent} />
      <MobileAnimatedTicker
        currentItem={currentItem}
        isTransitioning={isTransitioning}
      />
    </>
  );
};

export default TickerContent;
