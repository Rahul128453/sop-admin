"use client";

import { builder } from "@builder.io/sdk";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";

import SearchModal from "@/components/Header/SearchModal";
import TickerContent from "@/components/Header/TickerContent";
import type { HeaderProps } from "@/components/Header/types";
import type { BuilderCondition, GroupedCategory } from "@/lib/types";
import {
  addOverflowClass,
  BUILDER_GET_OPTIONS_LONG_CACHE,
  cn,
  removeOverflowClass,
} from "@/lib/utils";

const Button = dynamic(() =>
  import("@/components/ui/button").then((res) => res.Button)
);
const CategoriesSection = dynamic(
  () => import("@/components/Header/CategoriesSection")
);
const CategoryPage = dynamic(() => import("@/components/Header/CategoryPage"), {
  ssr: false,
});
const Logo = dynamic(() => import("@/components/Header/logo"));
const MobileSidebar = dynamic(
  () => import("@/components/Header/MobileSidebar")
);
const NavItems = dynamic(() => import("@/components/Header/NavItems"));

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

const Header: React.FC<HeaderProps> = ({
  cartLogo,
  countryLogo,
  hamBurgerLogo,
  logoUrl,
  myAccountMenu,
  topBar = true,
  topBarContent,
  topSearch,
  topSearchTitle,
  userLogo,
  switchingSpeed = 2400,
  enableSwitchingOnMobile = true,
  setApplyBlur,
}) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [groupedData, setGroupedData] = useState<GroupedCategory[]>([]);
  const [isAtTop, setIsAtTop] = useState(true);

  const toggleSidebar = () => {
    if (isSidebarOpen) {
      removeOverflowClass();
    } else {
      addOverflowClass();
    }
    setSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    const target = document.body;
    if (!target) return;
    // let timeoutId: NodeJS.Timeout | null = null;
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (
          mutation.type === 'attributes' &&
          mutation.attributeName === 'class'
        ) {

          const newClass = target.className;
          if (newClass?.includes('custom-blur')) {

            setApplyBlur(true);
          } else {
            if (window) {
              const width = window.innerWidth;
              if (width <= 640) {
                setTimeout(() => {
                  setApplyBlur(false);
                }, 200)
              }
              else if (width <= 1024) {
                setTimeout(() => {
                  setApplyBlur(false);
                }, 160)
              }
              else {
                setApplyBlur(false);
              }
            }
          }
        }
      });
    });

    observer.observe(target, { attributes: true });

    return () => {
      observer.disconnect();
    };
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsAtTop(scrollTop === 0);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const fetchBuilderConditions = async () => {
      try {
        const [builderResults, blogData] = await Promise.all([
          builder.getAll("url-mapping-model-pim", {
            ...BUILDER_GET_OPTIONS_LONG_CACHE,
            limit: 100,
            query: {
              published: "published",
              data: {
                type: "condition",
                env: process.env.NEXT_PUBLIC_NODE_ENV?.toUpperCase(),
              },
            },
          }),
          builder.getAll("blog-data", BUILDER_GET_OPTIONS_LONG_CACHE),
        ]);

        const grouped: Record<string, GroupedCategory> = {};

        builderResults.forEach((item) => {
          const data = item.data;
          const categoryName = data?.categoryName ?? "Uncategorized";
          const categoryId = data?.categoryId ?? "";
          const condition: BuilderCondition = {
            id: data?.dataId ?? "",
            name: data?.name ?? "",
            slug: data?.url ?? "",
          };
          const sortingKey = data?.sortingKey ?? null;
          const blogContent = blogData?.find(
            (f) =>
              f.data?.category?.toLowerCase() === categoryName.toLowerCase()
          )?.data;
          if (!grouped[categoryName]) {
            grouped[categoryName] = {
              categoryName,
              categoryId,
              conditions: [],
              categorySortingNumber: sortingKey,
              blogContent: blogContent,
            };
          }

          // If the category already exists but sorting is still undefined, update it
          if (
            sortingKey !== null &&
            (grouped[categoryName].categorySortingNumber === undefined ||
              grouped[categoryName].categorySortingNumber === null)
          ) {
            grouped[categoryName].categorySortingNumber = sortingKey;
          }

          grouped[categoryName].conditions.push(condition);
        });

        // Static order definition
        const staticOrder = ["Weight Care", "Men's", "Women's", "General"];

        const sortedGrouped = Object.values(grouped).sort((a, b) => {
          const indexA = staticOrder.indexOf(a.categoryName);
          const indexB = staticOrder.indexOf(b.categoryName);

          if (indexA === -1 && indexB === -1) {
            // If both are not found in static order, keep alphabetical
            return a.categoryName.localeCompare(b.categoryName);
          }
          if (indexA === -1) return 1;
          if (indexB === -1) return -1;

          return indexA - indexB;
        });

        setGroupedData(sortedGrouped);
      } catch {
        return null;
      }
    };

    fetchBuilderConditions();
  }, []);

  const categoriesData = useMemo(() => {
    return groupedData.map(({ categoryName, categoryId }) => ({
      name: categoryName,
      slug: categoryId,
    }));
  }, [groupedData]);

  const conditionsAssociateWithCategory = useMemo(() => {
    const result: Record<string, { name: string; url: string }[]> = {};

    groupedData.forEach(({ categoryName, conditions }) => {
      result[categoryName] = conditions.map((c) => ({
        name: c.name,
        url: c.slug,
      }));
    });

    return result;
  }, [groupedData]);

  const topBarVisible = topBar && !!topBarContent?.length && isAtTop;

  const blogContent = groupedData?.find(
    (f) => f.categoryName === selectedCategory
  )?.blogContent;
  return (
    <header
      className={cn(
        "relative box-border flex h-auto shrink-0 flex-col gap-5 bg-transparent",
        topBarVisible ? "" : "mt-6"
      )}
      aria-label="Page header"
    >
      {/* Top announcement bar */}
      {topBarVisible && (
        <div
          className={cn(
            "flex flex-col !h-10 max-h-10 gap-4 lg:flex-row items-center justify-center lg:gap-20 bg-red-600 py-1 text-white lg:py-2"
          )}
        >
          <TickerContent
            topBarContent={topBarContent}
            speed={switchingSpeed} // Configurable from Builder.io
            enableSwitchingOnMobile={enableSwitchingOnMobile}
          />
        </div>
      )}

      <div
        onMouseLeave={() => {
          removeOverflowClass();
          setSelectedCategory("");
        }}
        className="max-w-full w-full  2xl:mx-auto 2xl:w-full 2xl:max-w-screen-2xl lg:px-6 relative flex flex-col px-5"
      >
        <div
          className={cn(
            "relative block items-center justify-between rounded-2.5xl duration-0 bg-white px-3 py-4 lg:flex lg:px-8 lg:py-3",
            selectedCategory ? "lg:rounded-bl-none lg:rounded-br-none" : ""
          )}
        >
          <div className="flex items-center justify-between lg:block">
            <div className="flex items-center gap-[13px]">
              <Button
                className="flex h-auto items-center p-0 text-gray-800 lg:hidden"
                onClick={toggleSidebar}
                aria-label="Toggle menu 1"
                variant="textGrey"
              >
                <Image
                  src={hamBurgerLogo || ""}
                  alt="hamburger menu icon"
                  className="h-[13px] w-[15px]"
                  height={13}
                  width={15}
                  priority
                  fetchPriority="high"
                />
              </Button>
              <Logo src={logoUrl} height={24} width={192} />
            </div>

            <NavItems
              isForMobileView
              setSelectedCategory={setSelectedCategory}
              isSidebarOpen={true}
              myAccountMenu={myAccountMenu}
              cartLogo={cartLogo}
              userLogo={userLogo}
              countryLogo={countryLogo}
              setApplyBlur={setApplyBlur}
            />
          </div>
          <div className="hidden lg:block">
            <CategoriesSection
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              categories={categoriesData}
            />
          </div>
          <div className="lg:flex lg:items-center">
            <div className="lg:mt-0 flex mt-4">
              <SearchModal
                setSelectedCategory={setSelectedCategory}
                topSearchTitle={topSearchTitle}
                topSearches={topSearch}
              />
            </div>
            <NavItems
              setSelectedCategory={setSelectedCategory}
              isSidebarOpen={true}
              myAccountMenu={myAccountMenu}
              cartLogo={cartLogo}
              userLogo={userLogo}
              countryLogo={countryLogo}
              setApplyBlur={setApplyBlur}
            />
          </div>
        </div>
        <MobileSidebar
          isSidebarOpen={isSidebarOpen}
          setOpen={setSidebarOpen}
          logoUrl={logoUrl}
          conditionsAssociateWithCategory={conditionsAssociateWithCategory}
          categories={categoriesData}
        />
        {selectedCategory && (
          <CategoryPage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            conditionsAssociateWithCategory={conditionsAssociateWithCategory}
            blogContent={blogContent}
          />
        )}
      </div>
      {selectedCategory && (
        <div
          className={cn(
            "fixed z-40 hidden w-full bg-black duration-300 lg:block",
            selectedCategory ? "opacity-40" : "opacity-0 hidden -z-30",
            topBarVisible
              ? "top-[128px] h-[calc(100vh-128px)]"
              : "top-[88px] h-[calc(100vh-88px)]"
          )}
        />
      )}
    </header>
  );
};

export default Header;
