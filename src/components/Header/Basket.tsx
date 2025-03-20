"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import client from "@/lib/apollo-client";
import {
  getFormattedBasketForLoggedIn,
  getFormattedBasketForNotLoggedIn,
  handleGetCookie,
} from "@/lib/utils";

import BasketListing from "./BasketListing";
import { CheckoutsDocument, CustomCheckoutDocument } from "../../../saleor/api";
import type { BasketValues } from "../utils/types";

const Basket = ({
  setBasketData,
  basketData,
  isSidebarOpen,
  viewBasketRoute,
}: {
  setBasketData: (data: BasketValues | null) => void;
  basketData: BasketValues | null;
  isSidebarOpen: boolean;
  viewBasketRoute: string;
}) => {
  const router = useRouter();

  useEffect(() => {
    const getBasketData = async () => {
      try {
        const token = await handleGetCookie("token");
        const basketId = await handleGetCookie("basket_id");

        if (token && token?.value) {
          const { data } = await client.query({
            variables: { first: 10 },
            query: CheckoutsDocument,
            context: {
              headers: {
                Authorization: `Bearer ${token?.value}`,
              },
            },
            fetchPolicy: "no-cache",
          });
          setBasketData(getFormattedBasketForLoggedIn(data));
        } else if (basketId) {
          const { data } = await client.query({
            variables: { checkoutId: basketId },
            query: CustomCheckoutDocument,
            fetchPolicy: "no-cache",
          });
          setBasketData(getFormattedBasketForNotLoggedIn(data));
        }
      } catch {
        setBasketData(null);
      }
    };

    getBasketData();
  }, [setBasketData]);

  const handleOnBasketClick = () => {
    router.push(viewBasketRoute ?? "/basket");
  };

  return (
    <div className="relative box-border h-auto shrink-0">
      {(!basketData || !basketData?.checkoutItems?.length) && (
        <span
          className={`flex cursor-pointer flex-col items-center lg:flex-row ${
            isSidebarOpen ? "text-white lg:text-grey-old-900" : ""
          }`}
          onClick={handleOnBasketClick}
        >
          <Image
            width={24}
            height={24}
            src="/cart.svg"
            alt="cart icon"
            className="size-[19px]"
          />
        </span>
      )}

      {/* Show BasketListing only if we have checkoutItems */}
      {Boolean(basketData && basketData?.checkoutItems?.length) && (
        <BasketListing
          basketData={basketData as BasketValues}
          isSidebarOpen={isSidebarOpen}
          viewBasketRoute={viewBasketRoute}
        />
      )}
    </div>
  );
};

export default Basket;
