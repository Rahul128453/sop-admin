import React, { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface StickyHeaderProps {
  children: ReactNode;
  className?: string;
  applyBlur?: boolean;
}

const StickyHeader: React.FC<StickyHeaderProps> = ({
  children,
  className = "",
  applyBlur,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateHeaderHeight = () => {
      if (headerRef.current && contentRef.current) {
        const height = headerRef.current.offsetHeight;
        contentRef.current.style.setProperty("--header-height", `${height}px`);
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
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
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
        className={`fixed inset-x-0 top-0 z-50 will-change-transform transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        } ${className} ${!applyBlur ? "![mask-image:linear-gradient(to_bottom,black_89%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_89%,transparent_100%)]" : "pb-[5px]"}`}
        aria-hidden={!isVisible}
        tabIndex={isVisible ? 0 : -1}
      >
        {children}
      </div>
      <div
        ref={contentRef}
        className="mt-[var(--header-height,124px)]"
        aria-hidden="true"
      />
    </>
  );
};

export default StickyHeader;
