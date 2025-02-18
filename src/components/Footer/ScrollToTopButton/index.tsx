"use client";
import { ChevronUp } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = useCallback(() => {
    if (window.scrollY >= 200) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    // for mobile screen only
    <div
      className={`bg-white px-4 pb-6 pt-12 transition-opacity duration-300 md:hidden ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-label="scroll-to-top-container"
    >
      <Button
        radius="full"
        size="md"
        onClick={scrollToTop}
        aria-label="scroll-to-top-btn"
        variant={"secondary"}
        className={`w-full border-none bg-grey-50`}
      >
        <ChevronUp strokeWidth={2.25} size={"14px"} />
        Back to top
      </Button>
    </div>
  );
};

export default ScrollToTopButton;
