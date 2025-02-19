"use client";
import React, { useEffect, useRef } from "react";

import type { CategoryProps } from "@/lib/types";
import { cn, isEmpty } from "@/lib/utils";

import ContentSection from "./AdviceSupport";
import Categories from "./Categories";
import CategoryPage from "./CategoryPage";

type MainContentProps = {
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
  isSidebarOpen: boolean;
  categories: CategoryProps[];
  textForAdviceSupportSection: string;
  textForAdviceSupportUrl: string;
};

const MainContent: React.FC<MainContentProps> = ({
  selectedCategory,
  setSelectedCategory,
  isSidebarOpen,
  categories,
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setSelectedCategory("");
      }
    };

    document.addEventListener("mousemove", handleClickOutside);
    return () => {
      document.removeEventListener("mousemove", handleClickOutside);
    };
  }, [setSelectedCategory]);

  return (
    <div ref={containerRef} className="relative">
      <main
        className={cn(
          "relative mb-48 flex-col lg:mb-0",
          !isEmpty(selectedCategory) ? "" : "flex",
          !isEmpty(selectedCategory) && isSidebarOpen ? "hidden" : "",
        )}
      >
        <div className="container relative box-border flex shrink-0 flex-col">
          <div className="flex justify-between gap-0 max-lg:flex-col lg:gap-5">
            <Categories
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              isSidebarOpen={isSidebarOpen}
              categories={categories}
            />
            <ContentSection
              textForAdviceSupportSection={textForAdviceSupportSection}
              textForAdviceSupportUrl={textForAdviceSupportUrl}
            />
          </div>
        </div>
      </main>
      {isEmpty(selectedCategory) ? (
        <div className="hidden h-1 bg-blue-600 lg:block"></div>
      ) : (
        <div className=" h-1 bg-transparent lg:block"></div>
      )}
      {!isEmpty(selectedCategory) && (
        <div className="absolute top-0 z-50 hidden w-full md:top-14 lg:block">
          <CategoryPage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>
      )}
      {!isEmpty(selectedCategory) && (
        <div className="relative top-0 z-50 w-full lg:top-14 lg:hidden">
          <CategoryPage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>
      )}
    </div>
  );
};

export default MainContent;
