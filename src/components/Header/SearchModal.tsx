import { builder } from "@builder.io/sdk";
import { debounce } from "lodash";
import { ArrowLeft, Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";

import Link from "@/components/LinkComponent/linkComponent";
import { Button } from "@/components/ui/button";
// TODO: commented code as part of this FC-1230 ticket
import type { TopSearchProps } from "@/lib/types";
import { isEmpty, removeOverflowClass } from "@/lib/utils";

import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

const SearchModal = ({
  topSearchTitle,
  topSearches,
  setSelectedCategory,
}: {
  topSearchTitle: string;
  topSearches: TopSearchProps[];
  setSelectedCategory: Dispatch<SetStateAction<string>>;
}) => {
  // TODO: commented code as part of this FC-1230 ticket
  // const getBgColor = (status: string) => {
  //   if (status === StockBadgeValue.available) {
  //     return "bg-green-500";
  //   } else if (status === StockBadgeValue.back_soon) {
  //     return "bg-grey-old-500";
  //   } else if (status === StockBadgeValue.running_low) {
  //     return "bg-red-600";
  //   }
  //   return "";
  // };
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearchValue, setDebouncedSearchValue] = useState("");
  const [autoSuggestData, setAutoSuggestData] = useState<
    {
      url: string;
      text: string;
    }[]
  >([]);
  const [autoSuggestLoading, setAutoSuggestLoading] = useState(false);

  const debouncedFunction = useMemo(
    () => debounce(setDebouncedSearchValue, 700),
    [],
  );

  const handleSearchDebounced = useCallback(
    (value: string) => {
      if (value.length > 2 || !value?.length) {
        debouncedFunction(value);
      }
    },
    [debouncedFunction],
  );

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    handleSearchDebounced(value);
  };

  // Auto-suggest query
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!debouncedSearchValue) {
        setAutoSuggestData([]);
        return;
      }
      setAutoSuggestLoading(true);

      const formattedSearchStr = debouncedSearchValue
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      try {
        const modelName = "url-mapping-model-pim";
        const builderResults = await builder.getAll(modelName, {
          enrich: true,
          limit: 30,
          cache: false,
          query: {
            published: "published",
            data: {
              type: "condition",
              env: process.env.NEXT_PUBLIC_NODE_ENV?.toUpperCase(),
              name: { $regex: formattedSearchStr, $options: "i" },
            },
          },
        });

        const mapped = builderResults.map((item) => ({
          text: item.data?.name ?? "",
          url: item.data?.url?.trim() ?? "",
        }));

        setAutoSuggestData(mapped);
      } catch {
        return null;
      } finally {
        setAutoSuggestLoading(false);
      }
    };

    fetchSuggestions();
  }, [debouncedSearchValue]);

  // Product search query
  // TODO: commented code as part of this FC-1230 ticket
  // const { data: productSearchData, loading: productSearchDataLoading } =
  //   useProductSearchQuery({
  //     variables: { first: 10, search: debouncedSearchValue },
  //     skip: !debouncedSearchValue, // Skip query if no debounced search value
  //   });

  useEffect(() => {
    if (!open) {
      setSearchValue("");
      handleSearchDebounced("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    return () => {
      debouncedFunction.cancel();
    };
  }, [debouncedFunction]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !isEmpty(searchValue)) {
        const url = `/browse/q-${encodeURIComponent(
          searchValue?.toLocaleLowerCase()?.replaceAll(" ", "-"),
        )}/`;
        router.push(`${window.location.origin}/${url}`);
        if (pathname === url) {
          setOpen(false);
        }
      }
    },
    [searchValue, router, pathname],
  );

  const isNoResults =
    isEmpty(autoSuggestData) &&
    // TODO: commented code as part of this FC-1230 ticket
    // !productSearchDataLoading &&
    !autoSuggestLoading &&
    // TODO: commented code as part of this FC-1230 ticket
    // isEmpty(productSearchData?.productSearch?.edges) &&
    !isEmpty(debouncedSearchValue);

  return (
    <>
      <Button
        onClick={() => {
          setSelectedCategory("");
          removeOverflowClass();
          setOpen(true);
        }}
        onFocus={() => setSelectedCategory("")}
        className="w-full lg:mr-4 justify-start rounded-[160px] border-[1.5px] border-button-tertiary-stroke bg-button-search py-[13px] pl-4 pr-[18px] text-xs-plus font-normal leading-[22.1px] text-button-search-text hover:bg-button-search lg:w-fit hover:border-red-600"
      >
        <Search className="mr-[5px]" />
        Search
      </Button>
      <Dialog open={open} onOpenChange={(val) => setOpen(val)}>
        <DialogTitle className="sr-only">Search</DialogTitle>
        <DialogContent
          className="max-w-screen max-lg:!h-dvh max-lg:!max-h-dvh translate-x-0 translate-y-0 overflow-auto max-lg:inset-0 max-lg:w-screen lg:top-[64px] lg:max-h-[70dvh] lg:translate-y-0 lg:rounded-[32px] lg:max-w-[743px] !bottom-auto !h-auto"
          onInteractOutside={() => {
            setOpen(false);
          }}
        >
          <div className="flex flex-col p-0 lg:p-5">
            <div className="relative mb-4 max-lg:m-4 lg:mb-6 lg:p-0">
              <div className="absolute left-4 top-1/2 z-30 size-6 -translate-y-1/2 text-pure-black lg:size-6">
                <ArrowLeft
                  strokeWidth={1.3}
                  className="cursor-pointer"
                  size={24}
                  onClick={() => setOpen(false)}
                />
              </div>
              <Input
                placeholder="Search"
                hideCheckmark
                value={searchValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                className="h-12 rounded-full bg-grey-old-100 pl-12 placeholder:text-base placeholder:text-grey-old-500 lg:pl-12"
              />
            </div>
            <hr className="mb-10 block h-0.5 bg-pure-black/10 lg:hidden" />
            <div className="px-4 lg:px-0">
              {isEmpty(autoSuggestData) &&
                // TODO: commented code as part of this FC-1230 ticket
                // isEmpty(productSearchData?.productSearch?.edges) &&
                (!isNoResults ? (
                  <div className="mb-2 flex flex-col gap-3">
                    <p className="text-base text-pure-black leading-[1.6] tracking-heading2 lg:leading-[1.7] lg:tracking-heading1">
                      {topSearchTitle}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {topSearches?.map((data: TopSearchProps) => (
                        <Link
                          key={data.label + data.url}
                          className="flex cursor-pointer items-center gap-1 rounded-[100px] border border-[#E8DFD7] px-4 py-[6.5px] text-[15px] font-normal leading-sm text-pure-black"
                          href={data.url}
                        >
                          <Search className="inline-block size-4" />
                          {data.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="mb-4 mt-2 text-sm font-normal">
                    No results for &quot;{debouncedSearchValue}&quot;
                  </p>
                ))}
              {!isEmpty(autoSuggestData) && (
                <div className="flex flex-col">
                  <p className="py-[9px] text-xs-plus font-normal leading-[22.1px] text-pure-black opacity-70">
                    Suggested searches
                  </p>
                  {autoSuggestData?.map((data, index) => (
                    <Link
                      href={
                        !data?.url?.startsWith("/")
                          ? `/${data?.url}`
                          : data?.url
                      }
                      onClick={() => {
                        if (pathname.includes(data?.url)) {
                          setOpen(false);
                        }
                      }}
                      key={`${data?.text}_${index}`}
                      className="py-[6.5px] text-base font-normal leading-[1.7] text-pure-black tracking-heading1"
                    >
                      {data?.text || "No suggestion text available"}
                    </Link>
                  ))}
                </div>
              )}
              {/* TODO: commented code as part of this FC-1230 ticket  */}
              {/*
              {!isEmpty(productSearchData?.productSearch?.edges) && (
                <div>
                  <p className="py-[11px] text-xs-plus leading-[22.1px] text-pure-black lg:py-[9px]">
                    Suggested products
                  </p>
                  <div className="flex flex-col">
                    {productSearchData?.productSearch?.edges.map((data) => (
                      <Link
                        href={getAUProductUrl(
                          data.node.productName || "",
                          data.node.conditionName || ""
                        )}
                        key={`${data?.node?.productName}_${data?.node?.conditionName}`}
                        className="flex h-[88px] w-full cursor-pointer items-center justify-between py-1"
                      >
                        <div className="flex items-center gap-3">
                          <Image
                            src={
                              data?.node?.image && data.node.image !== null
                                ? data.node.image
                                : "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb5238974f3ce4d25bb6c1d277bff1a7d"
                            }
                            alt={data?.node?.productName || ""}
                            width={80}
                            height={80}
                            objectFit="cover"
                            className="size-20 rounded-2xl"
                            priority
                          />
                          <div className="flex flex-col">
                            <p className="text-base leading-heading3 text-pure-black">
                              {data?.node?.productName || ""}
                            </p>
                            <p className="text-base leading-heading3 text-pure-black opacity-70">
                              From ${data?.node?.pricePerDose} per dose
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-[5px] rounded-lg border border-pure-black px-[17px] py-[7px]">
                          <span
                            className={cn(
                              "size-[9px] rounded-full",
                              getBgColor(
                                StockBadgeValue[
                                  data?.node
                                    ?.stockStatus as keyof typeof StockBadgeValue
                                ]
                              )
                            )}
                          />
                          <p className="text-xs-plus leading-[22.1px] text-pure-black">
                            {
                              StockBadgeValue[
                                data?.node
                                  ?.stockStatus as keyof typeof StockBadgeValue
                              ]
                            }
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )} */}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SearchModal;
