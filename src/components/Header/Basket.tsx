"use client";

import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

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
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const getBasketData = async () => {
      try {
        const token = await handleGetCookie("token");
        const basketId = await handleGetCookie("basket_id");

        if (token) {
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
          console.log("basket data---->", data);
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
      } finally {
        setLoading(false);
      }
    };

    getBasketData();
  }, [setBasketData]);

  const handleOnBasketClick = () => {
    router.push(viewBasketRoute ?? "/basket");
  };

  return (
    <div className="relative box-border h-auto shrink-0">
      {!loading && (!basketData || basketData?.checkoutItems?.length === 0) && (
        <span
          className={`flex cursor-pointer flex-col items-center p-2 lg:flex-row ${
            isSidebarOpen ? "text-white lg:text-grey-900" : ""
          }`}
          onClick={handleOnBasketClick}
        >
          <ShoppingCart className="mr-2" />
          <p
            className={`${
              isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden"
            }`}
          >
            Basket
          </p>
        </span>
      )}

      {/* Show BasketListing only if we have checkoutItems */}
      {!loading && basketData && basketData?.checkoutItems?.length > 0 && (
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
