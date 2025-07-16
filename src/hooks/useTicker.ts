import { useEffect, useState } from "react";

interface TickerItem {
  topLabel: string;
  topImageUrl?: string;
  shouldShowOnMobile?: boolean;
}

interface UseTickerProps {
  items: TickerItem[];
  speed?: number;
}

export const useTicker = ({
  items,
  speed = 2400, // Total cycle time in milliseconds (2000-2800ms recommended)
}: UseTickerProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (items.length <= 1) return;

    const fadeOutDuration = 500; // 500ms fade out
    const totalCycleTime = speed; // Total cycle time is the configurable speed

    const interval = setInterval(() => {
      // Start fade out
      setIsTransitioning(true);

      // After fade out, change message and start fade in
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
        setIsTransitioning(false);
      }, fadeOutDuration);
    }, totalCycleTime);

    return () => clearInterval(interval);
  }, [items.length, speed]);

  return {
    currentItem: items[currentIndex],
    currentIndex,
    isTransitioning,
    totalItems: items.length,
  };
};
