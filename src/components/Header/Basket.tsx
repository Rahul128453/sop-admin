"use client";

import Image from "next/image";
import { useEffect } from "react";

import Link from "@/components/LinkComponent/linkComponent";
import client from "@/lib/apollo-client";
import {
  getFormattedBasketForLoggedIn,
  getFormattedBasketForNotLoggedIn,
  handleGetCookie,
  handleSetCookie,
} from "@/lib/utils";

import BasketListing from "./BasketListing";
import { CheckoutsDocument, CustomCheckoutDocument } from "../../../saleor/api";
import type { BasketValues } from "../utils/types";

const Basket = ({
  setBasketData,
  basketData,
  isSidebarOpen,
  viewBasketRoute,
  cartLogo,
}: {
  setBasketData: (data: BasketValues | null) => void;
  basketData: BasketValues | null;
  isSidebarOpen: boolean;
  viewBasketRoute: string;
  cartLogo: string;
}) => {
  useEffect(() => {
    const getBasketData = async () => {
      try {
        const [token, basketId] = await Promise.all([
          handleGetCookie("token"),
          handleGetCookie("basket_id"),
        ]);

        if (token?.value) {
          const { data } = await client.query({
            variables: { first: 10 },
            query: CheckoutsDocument,
            context: {
              headers: {
                Authorization: `Bearer ${token.value}`,
              },
            },
            fetchPolicy: "no-cache",
          });

          const newBasketId = data?.customMe?.checkouts?.edges?.[0]?.node?.id;
          if (newBasketId) {
            await handleSetCookie({ name: "basket_id", value: newBasketId });
          } else {
            await handleSetCookie({ name: "basket_id", value: "" });
          }

          setBasketData(getFormattedBasketForLoggedIn(data));
        } else if (basketId?.value) {
          const { data } = await client.query({
            variables: { checkoutId: basketId.value },
            query: CustomCheckoutDocument,
            fetchPolicy: "no-cache",
          });
          const basket_id = data?.customCheckout?.id;
          if (!basket_id) {
            await handleSetCookie({ name: "basket_id", value: "" });
          } else {
            const assessmentSubmissionId =
              data?.customCheckout?.lines?.[0]?.assessmentSubmissionId;
            await handleSetCookie({
              name: "assessment_id",
              value: assessmentSubmissionId,
            });
          }
          setBasketData(getFormattedBasketForNotLoggedIn(data));
        } else {
          setBasketData(null);
        }
      } catch {
        handleSetCookie({ name: "basket_id", value: "" });
        setBasketData(null);
      }
    };

    getBasketData();
  }, [setBasketData]);

  return (
    <div className="relative box-border h-auto shrink-0">
      {!basketData?.checkoutItems?.length && (
        <Link
          prefetch={false}
          href={viewBasketRoute ?? "/basket"}
          className={`flex cursor-pointer flex-col items-center lg:flex-row focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
            isSidebarOpen ? "text-white lg:text-grey-old-900" : ""
          }`}
        >
          <Image
            width={24}
            height={24}
            src={cartLogo || ""}
            alt="Cart icon"
            className="size-[19px]"
            priority
          />
        </Link>
      )}

      {/* Show BasketListing only if we have checkoutItems */}
      {Boolean(basketData?.checkoutItems?.length) && (
        <BasketListing
          basketData={basketData as BasketValues}
          isSidebarOpen={isSidebarOpen}
          viewBasketRoute={viewBasketRoute}
          cartLogo={cartLogo}
        />
      )}
    </div>
  );
};

export default Basket;
