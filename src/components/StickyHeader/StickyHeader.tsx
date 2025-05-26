import React, { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface StickyHeaderProps {
  children: ReactNode;
  className?: string;
}

const StickyHeader: React.FC<StickyHeaderProps> = ({
  children,
  className = "",
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [contentMargin, setContentMargin] = useState("mb-[124px]");
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateHeaderHeight = () => {
      if (headerRef.current && contentRef.current) {
        const height = headerRef.current.offsetHeight;
        contentRef.current.style.marginTop = `${height}px`;
        setContentMargin(""); // Remove default margin
      }
    };
    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);
    return () => {
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastScrollY) {
            setIsVisible(false);
          } else {
            setIsVisible(true);
          }
          setLastScrollY(currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <>
      <div
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isVisible ? "visible translate-y-0" : "invisible -translate-y-full"
        } ${className}`}
        aria-hidden={!isVisible}
        tabIndex={isVisible ? 0 : -1}
        style={{ visibility: isVisible ? "visible" : "hidden" }}
      >
        {children}
      </div>
      <div ref={contentRef} className={contentMargin} />
    </>
  );
};

export default StickyHeader;
