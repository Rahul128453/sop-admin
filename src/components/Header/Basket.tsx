"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect } from "react";

import Link from "@/components/LinkComponent/linkComponent";
import type { BasketValues } from "@/components/utils/types";
import client from "@/lib/apollo-client";
import {
  getFormattedBasketForLoggedIn,
  getFormattedBasketForNotLoggedIn,
  handleGetCookies,
  handleSetCookie,
} from "@/lib/utils";

import { CheckoutsDocument, CustomCheckoutDocument } from "../../../saleor/api";

const BasketListing = dynamic(
  () => import("@/components/Header/BasketListing"),
);

const Basket = ({
  setBasketData,
  basketData,
  isSidebarOpen,
  cartLogo,
}: {
  setBasketData: (data: BasketValues | null) => void;
  basketData: BasketValues | null;
  isSidebarOpen: boolean;
  cartLogo: string;
}) => {
  const getBasketData = async () => {
    try {
      const [cookiesData] = await Promise.all([
        handleGetCookies(["token", "basket_id"]),
      ]);

      const [token, basketId] = cookiesData;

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
        await handleSetCookie({
          name: "basket_id",
          value: newBasketId || "",
        });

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

  useEffect(() => {
    getBasketData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleBasketItemRemoved = () => {
      getBasketData();
    };

    // Listen to the event
    window.addEventListener("basketItemRemoved", handleBasketItemRemoved);

    // Cleanup listener when the component unmounts
    return () => {
      window.removeEventListener("basketItemRemoved", handleBasketItemRemoved);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative box-border h-auto shrink-0">
      {!basketData?.checkoutItems?.length && (
        <Link
          href="/basket/"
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
            fetchPriority="high"
          />
        </Link>
      )}

      {/* Show BasketListing only if we have checkoutItems */}
      {Boolean(basketData?.checkoutItems?.length) && (
        <BasketListing
          basketData={basketData as BasketValues}
          isSidebarOpen={isSidebarOpen}
          cartLogo={cartLogo}
        />
      )}
    </div>
  );
};

export default Basket;
