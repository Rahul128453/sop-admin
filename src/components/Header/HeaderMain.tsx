"use client";
import { builder } from "@builder.io/sdk";
import Image from "next/image";
import React, { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

import CategoriesSection from "./CategoriesSection";
import CategoryPage from "./CategoryPage";
import Logo from "./logo";
import MobileSidebar from "./MobileSidebar";
import NavItems from "./NavItems";
import SearchModal from "./SearchModal";
import type { HeaderProps } from "./types";
import { useGetHeaderCategoriesQuery } from "../../../saleor/api";
import { Button } from "../ui/button";

type CategoriesData = Record<string, string[]>;

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

const Header: React.FC<HeaderProps> = ({
  topBarContent,
  logoUrl,
  topSearchTitle,
  topSearch,
  topBar = true,
  blogContent,
  myAccountMenu,
  loginRoute,
  viewBasketRoute,
}) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<string>("");
  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  const { data } = useGetHeaderCategoriesQuery({
    variables: { first: 4, firstConditionsCount: 50, firstProductsCounts: 100 },
  });

  const categoriesData = useMemo(() => {
    if (data?.customCategories?.edges) {
      return data.customCategories.edges.map((edge) => ({
        name: edge.node.name,
        slug: edge.node.slug,
      }));
    }
    return [];
  }, [data]);

  const conditionsAssociateWithCategory = useMemo(() => {
    const categoriesData: CategoriesData = {};

    data?.customCategories?.edges.forEach(({ node }) => {
      const categoryName = node.name;
      const conditions =
        node.conditions?.edges?.map((condition) => condition.node.name) || [];
      if (categoriesData[categoryName]) {
        categoriesData[categoryName].push(...conditions);
      } else {
        categoriesData[categoryName] = conditions;
      }
    });
    return categoriesData;
  }, [data?.customCategories]);

  const productsAssociateWithCondition = useMemo(() => {
    const conditionData: { [x: string]: { name: string; slug: string }[] } = {};

    data?.customCategories?.edges.forEach(({ node }) => {
      node.conditions?.edges?.forEach(({ node }) => {
        const conditionName = node.name;
        const products =
          node.products?.edges?.map((product) => ({
            name: product.node.name,
            slug: product.node.slug,
          })) || [];
        if (conditionData[conditionName]) {
          conditionData[conditionName].push(...products);
        } else {
          conditionData[conditionName] = products;
        }
      });
    });
    return conditionData;
  }, [data?.customCategories]);

  const topBarVisible = topBar && !!topBarContent?.length;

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
            "flex flex-col gap-4 lg:flex-row items-center justify-center lg:gap-20 bg-red-600 py-1 text-white lg:py-2",
            topBarContent.every((s) => !s.shouldShowOnMobile)
              ? "max-lg:hidden"
              : ""
          )}
        >
          {topBarContent?.map((content) => (
            <div
              key={content.topLabel}
              className={cn(
                "flex items-center gap-2",
                content.shouldShowOnMobile ? "" : "hidden lg:flex"
              )}
            >
              <Image
                loading="lazy"
                height={18}
                width={18}
                src={content.topImageUrl || ""}
                alt="info icon"
                className="shrink-0"
              />
              <p className="text-xs-plus leading-[22.1px] text-white">
                {content.topLabel}
              </p>
            </div>
          ))}
        </div>
      )}

      <div
        onMouseLeave={() => {
          document.body.classList.remove('overflow-hidden')
          setSelectedCategory("")
        }}
        className="container relative flex flex-col"
      >
        <div
          className={cn(
            "relative block items-center justify-between rounded-2.5xl bg-white px-3 py-4 lg:flex lg:px-8 lg:py-3",
            selectedCategory
              ? "lg:rounded-bl-none lg:rounded-br-none"
              : ""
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
                  src="/hamburger.svg"
                  alt="hamburger menu icon"
                  className="h-[13px] w-[15px]"
                  height={13}
                  width={15}
                />
              </Button>
              <Logo src={logoUrl} height={24} width={192} />
            </div>

            <NavItems
              isForMobileView
              loginRoute={loginRoute}
              viewBasketRoute={viewBasketRoute}
              setSelectedCategory={setSelectedCategory}
              isSidebarOpen={true}
              myAccountMenu={myAccountMenu}
            />
          </div>
          <div className="mt-4 flex lg:hidden">
            <SearchModal
              setSelectedCategory={setSelectedCategory}
              topSearchTitle={topSearchTitle}
              topSearches={topSearch}
            />
          </div>
          <div className="hidden lg:block">
            <CategoriesSection
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              categories={categoriesData}
            />
          </div>

          <div className="hidden lg:flex lg:items-center">
            <SearchModal
              setSelectedCategory={setSelectedCategory}
              topSearchTitle={topSearchTitle}
              topSearches={topSearch}
            />
            <NavItems
              loginRoute={loginRoute}
              viewBasketRoute={viewBasketRoute}
              setSelectedCategory={setSelectedCategory}
              isSidebarOpen={true}
              myAccountMenu={myAccountMenu}
            />
          </div>
        </div>
        <MobileSidebar
          isSidebarOpen={isSidebarOpen}
          setOpen={setSidebarOpen}
          logoUrl={logoUrl}
          conditionsAssociateWithCategory={conditionsAssociateWithCategory}
          categories={categoriesData}
          productsAssociateWithCondition={productsAssociateWithCondition}
        />

        {!isSidebarOpen && selectedCategory && (
          <CategoryPage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            conditionsAssociateWithCategory={conditionsAssociateWithCategory}
            blogContent={blogContent}
          />
        )}
      </div>
      {selectedCategory && !isSidebarOpen && (
        <div className="fixed top-[88px] z-40 hidden h-[calc(100vh-88px)] w-full bg-black opacity-40 lg:block" />
      )}
    </header>
  );
};

export default Header;
