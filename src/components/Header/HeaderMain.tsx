"use client";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import React, { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import MainContent from "./BottomHeader";
import Logo from "./logo";
import NavItems from "./NavItems";
import SearchBar from "./SearchBar";
import type { HeaderProps } from "./types";
import { useCategoriesQuery } from "../../../saleor/api";

const HeaderMain: React.FC<HeaderProps> = ({
  topImageUrl,
  topLabel,
  logoUrl,
  topSearchTitle,
  topSearch,
  topBar = true,
  mobileLogoUrl,
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
  myAccountMenu,
  loginRoute,
  viewBasketRoute,
}) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [isFocused, setIsFocused] = useState(false);
  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  const { data } = useCategoriesQuery({
    variables: { first: 6 },
  });

  const categoriesData = useMemo(() => {
    if (data?.categories?.edges) {
      return data.categories.edges.map((edge) => ({
        name: edge.node.name,
        slug: edge.node.slug,
      }));
    }
    return [];
  }, [data]);

  return (
    <header
      className="relative box-border flex h-auto shrink-0 flex-col bg-white"
      aria-label="Page header"
    >
      {/* Top announcement bar */}
      {topBar && (
        <div className="flex items-center justify-center bg-blue-600 py-1 text-white lg:py-2">
          {topImageUrl && (
            <Image
              loading="lazy"
              src={topImageUrl || ""}
              alt="Company Logo"
              className="!relative mr-2 box-border !size-3 shrink-0 overflow-hidden"
              fill
            />
          )}
          <span className="text-sm">{topLabel}</span>
        </div>
      )}

      {/* Main header */}
      <div
        className={cn(
          "container relative block items-center justify-between py-0 lg:flex lg:py-3 lg:pt-5",
          isFocused ? "px-0" : ""
        )}
      >
        {/* <div> */}
        <div className="flex items-center justify-between pt-4 md:pt-0 lg:block">
          <div className="flex items-center gap-2">
            <Button
              className="flex items-center p-2 text-gray-800 lg:hidden"
              onClick={toggleSidebar}
              aria-label="Toggle menu 1"
              variant="textGrey"
            >
              {isSidebarOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} className="!size-6" />
              )}
            </Button>
            <Logo
              src={logoUrl}
              height={32}
              width={130}
              mobileLogoUrl={mobileLogoUrl}
              isSidebarOpen={isSidebarOpen}
            />
          </div>
          <div>
            <div className="lg:hidden">
              <NavItems
                isSidebarOpen={isSidebarOpen}
                myAccountMenu={myAccountMenu}
                loginRoute={loginRoute}
                viewBasketRoute={viewBasketRoute}
              />
            </div>
          </div>

          {/* Logo */}
        </div>

        {/* Search bar */}
        <div
          className={cn(
            "mx-0 grow py-4 md:py-5 lg:mx-5 lg:block lg:py-0",
            isFocused
              ? "absolute -top-8 h-full w-full lg:relative lg:top-0 lg:w-auto"
              : ""
          )}
        >
          <SearchBar
            setIsFocused={setIsFocused}
            isFocused={isFocused}
            topSearchTitle={topSearchTitle}
            topSearches={topSearch}
          />
        </div>
        <div className="hidden lg:flex">
          <NavItems
            isSidebarOpen={true}
            myAccountMenu={myAccountMenu}
            loginRoute={loginRoute}
            viewBasketRoute={viewBasketRoute}
          />
        </div>
      </div>
      <div className="block h-1 bg-blue-600 lg:hidden"></div>

      {/* Sidebar for mobile */}
      <div
        className={`absolute left-0 top-0 z-40 w-full bg-white shadow-lg lg:h-full ${
          isSidebarOpen ? "translate-x-0 rounded-b-xl" : "-translate-x-full"
        } transition-transform duration-300 lg:hidden`}
      >
        <div className="flex h-full flex-col">
          <div className="bg-blue-600 px-4 py-3">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center">
                <div className="mr-4">
                  <Logo
                    src={logoUrl}
                    height={40}
                    width={40}
                    mobileLogoUrl={mobileLogoUrl}
                    isSidebarOpen={isSidebarOpen}
                  />
                </div>
                <Button
                  className="flex flex-col items-center gap-0 p-0 text-gray-800 lg:hidden"
                  onClick={toggleSidebar}
                  aria-label="Toggle menu"
                  variant="textGrey"
                  size="xl"
                >
                  {isSidebarOpen ? (
                    <X size={24} className="!size-6 text-white" />
                  ) : (
                    <Menu size={24} />
                  )}
                  <p className="text-sm text-white">Close</p>
                </Button>
              </div>

              <div>
                <nav className="">
                  <NavItems
                    isSidebarOpen={isSidebarOpen}
                    myAccountMenu={myAccountMenu}
                    loginRoute={loginRoute}
                    viewBasketRoute={viewBasketRoute}
                  />
                </nav>
              </div>
            </div>

            {/* Search bar */}
            <div className="grow pt-3 lg:flex">
              <SearchBar
                setIsFocused={setIsFocused}
                isFocused={isFocused}
                topSearchTitle={topSearchTitle}
                topSearches={topSearch}
              />
            </div>
          </div>

          <div className="block lg:hidden">
            {isSidebarOpen && (
              <MainContent
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                isSidebarOpen={isSidebarOpen}
                categories={categoriesData}
                textForAdviceSupportSection={textForAdviceSupportSection}
                textForAdviceSupportUrl={textForAdviceSupportUrl}
              />
            )}
          </div>
        </div>
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={toggleSidebar}
          aria-hidden="true"
        ></div>
      )}

      <div className="hidden lg:block">
        {!isSidebarOpen && (
          <MainContent
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            isSidebarOpen={isSidebarOpen}
            categories={categoriesData}
            textForAdviceSupportSection={textForAdviceSupportSection}
            textForAdviceSupportUrl={textForAdviceSupportUrl}
          />
        )}
      </div>
    </header>
  );
};

export default HeaderMain;
