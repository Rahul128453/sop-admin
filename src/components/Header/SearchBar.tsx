// TODO: to remove this file as we replaced this functionality with search modal.
"use client";
import { debounce } from "lodash";
import { ArrowLeft, Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { KeyboardEvent } from "react";
import React, { useCallback, useState } from "react";

import Link from "@/components/LinkComponent/linkComponent";
import { Input } from "@/components/ui/input";
import { type StockBadgeType, StockBadgeValue } from "@/lib/types";
import { cn, getAUProductUrl, isEmpty } from "@/lib/utils";

import StockBadge from "./StockBadge";
import {
  useAutoSuggestQuery,
  useProductSearchQuery,
} from "../../../saleor/api";

type SearchBarProps = {
  topSearchTitle: string;
  topSearches: TopSearchProps[];
  setIsFocused: React.Dispatch<React.SetStateAction<boolean>>;
  isFocused: boolean;
};

export type TopSearchProps = {
  label: string;
  url: string;
};

const SearchBar: React.FC<SearchBarProps> = ({
  topSearchTitle,
  topSearches,
  setIsFocused,
  isFocused,
}) => {
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearchValue, setDebouncedSearchValue] = useState("");
  const router = useRouter();
  // Debounce the search value
  const debouncedFunction = debounce(
    (value: string, callback: (trimmedValue: string) => void) => {
      callback(value);
    },
    300
  );

  const handleSearchDebounced = useCallback(
    (value: string) => {
      if (value.length > 2 || !value?.length) {
        debouncedFunction(value, setDebouncedSearchValue);
      }
    },
    [debouncedFunction]
  );

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    handleSearchDebounced(value);
  };

  // Auto-suggest query
  const { data: autoSuggestData, loading: autoSuggestLoading } =
    useAutoSuggestQuery({
      variables: { search: debouncedSearchValue },
      skip: !debouncedSearchValue, // Skip query if no debounced search value
    });

  // Product search query
  const { data: productSearchData, loading: productSearchDataLoading } =
    useProductSearchQuery({
      variables: { first: 10, search: debouncedSearchValue },
      skip: !debouncedSearchValue, // Skip query if no debounced search value
    });

  const highlightText = (text: string, searchValue: string) => {
    if (!searchValue) return text;

    const regex = new RegExp(`(${searchValue})`, "i");
    const parts = text.split(regex);

    return parts.map((part) => (
      <span
        key={part}
        className={cn(
          part.toLowerCase() !== searchValue.toLowerCase() ? "font-bold" : ""
        )}
      >
        {part}
      </span>
    ));
  };

  const focusOut = useCallback(
    (e: React.FocusEvent<HTMLInputElement, Element>) => {
      if (!e.relatedTarget?.closest("#suggestions-list")) {
        setTimeout(() => setIsFocused(false), 150);
      }
    },
    [setIsFocused]
  );

  const handleFocusSet = useCallback(
    (value: boolean) => () => {
      setIsFocused(value);
    },
    [setIsFocused]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !isEmpty(searchValue)) {
        router.push(
          `${window.location.origin}/browse/q-${encodeURIComponent(
            searchValue?.toLocaleLowerCase()?.replaceAll(" ", "-")
          )}`
        );
      }
    },
    [searchValue, router]
  );

  const isNoResults =
    isEmpty(autoSuggestData?.autoSuggest) &&
    !productSearchDataLoading &&
    !autoSuggestLoading &&
    isEmpty(productSearchData?.productSearch?.edges) &&
    !isEmpty(debouncedSearchValue);

  return (
    <div className="relative z-30 flex h-12 flex-col max-md:ml-0 max-md:w-full">
      {isFocused && (
        <div
          className="fixed inset-0 z-40 bg-black/50"
          onClick={handleFocusSet(false)}
        ></div>
      )}

      {/* Search Input */}
      <div className={`relative ${isFocused ? "px-5" : ""} z-50`}>
        <span
          className={`absolute ${
            isFocused ? "left-8 hidden lg:block" : "left-3"
          } top-1/2 z-50 -translate-y-1/2 text-grey-500`}
        >
          <Search size={24} />
        </span>
        <span
          className={cn(
            "absolute",
            isFocused ? "left-8 block lg:hidden" : "left-3 hidden",
            "top-1/2 z-50 -translate-y-1/2 text-grey-500"
          )}
        >
          <ArrowLeft size={24} onClick={handleFocusSet(false)} />
        </span>
        <Input
          placeholder="Search"
          type="search"
          value={searchValue}
          onChange={handleInputChange}
          className="h-12 rounded-full bg-grey-100 pl-12 placeholder:text-base placeholder:text-grey-500"
          onFocus={handleFocusSet(true)}
          onBlur={focusOut}
          onKeyDown={handleKeyDown}
        />
      </div>

      {/* Suggestions */}
      {isFocused && (
        <div
          id="suggestions-list"
          className="absolute z-40 -mt-3 w-full rounded-xl border bg-white pt-14 shadow-md"
        >
          <div className="mt-4 block h-1 bg-blue-600 lg:hidden"></div>
          <div>
            {isEmpty(autoSuggestData?.autoSuggest) &&
              isEmpty(productSearchData?.productSearch?.edges) && (
                <div>
                  <h3 className="py-4 pl-6 text-sm font-semibold text-grey-old-900">
                    {isNoResults ? (
                      <>
                        <p className="mb-4 mt-2 text-sm font-normal">
                          No results for &quot;{debouncedSearchValue}&quot;
                        </p>
                        <p>You might be interested in these popular searches</p>
                      </>
                    ) : (
                      topSearchTitle
                    )}
                  </h3>
                  <div className="flex flex-wrap gap-2 px-5 pb-3">
                    {topSearches?.map((data: TopSearchProps) => (
                      <Link
                        key={data.label + data.url}
                        className="cursor-pointer rounded-full border border-grey-300 px-3 py-1.5 text-sm font-medium leading-sm text-grey-600 transition"
                        href={data.url}
                      >
                        <Search className="mr-1 inline-block size-4" />
                        {data.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
          </div>
          <div>
            <div className="mx-0 my-6 flex h-[calc(100vh-225px)] flex-col lg:mx-10 lg:h-full">
              {!isEmpty(autoSuggestData?.autoSuggest) && (
                <>
                  <p className="flex h-10 items-center pl-4 text-sm text-grey-500 lg:pl-6">
                    Suggested searches
                  </p>
                  {autoSuggestData?.autoSuggest?.map((data, index) => (
                    <Link
                      href={getAUProductUrl("", data?.text || "")}
                      key={`${data?.text}_${index}`}
                      className="h-10 w-max cursor-pointer px-6 py-2 text-base text-grey-old-900"
                    >
                      {highlightText(
                        data?.text || "No suggestion text available",
                        debouncedSearchValue
                      )}
                    </Link>
                  ))}
                </>
              )}
              {!isEmpty(productSearchData?.productSearch?.edges) && (
                <>
                  <p className="flex h-10 items-center pl-4 text-sm text-grey-500 lg:pl-6">
                    Suggested products
                  </p>
                  {productSearchData?.productSearch?.edges.map((data) => {
                    return (
                      <Link
                        href={getAUProductUrl(
                          data.node.productName || "",
                          data.node.conditionName || ""
                        )}
                        key={`${data?.node?.productName}_${data?.node?.conditionName}`}
                        className="flex h-14 cursor-pointer items-center gap-3 px-4 text-sm lg:px-6"
                      >
                        <div className="size-10 rounded-md bg-grey-50 p-1">
                          <Image
                            src={
                              data?.node?.image && data.node.image !== null
                                ? data.node.image
                                : "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb5238974f3ce4d25bb6c1d277bff1a7d"
                            }
                            alt={data?.node?.productName || ""}
                            width={40}
                            height={40}
                            objectFit="cover"
                            className="relative size-8"
                            priority
                          />
                        </div>
                        <div className="flex flex-col">
                          <p className="text-base text-grey-old-900">
                            {data?.node?.productName || ""}
                          </p>
                          <p>
                            <StockBadge
                              status={
                                StockBadgeValue[
                                  data?.node
                                    ?.stockStatus as keyof typeof StockBadgeValue
                                ] as StockBadgeType
                              }
                              className="flex h-5 min-h-1 items-center bg-transparent pl-0 shadow-none"
                              from="search"
                            />
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
