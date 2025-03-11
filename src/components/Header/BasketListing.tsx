import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { formatCurrency } from "@/lib/utils";

import { Button } from "../ui/button";
import { DropdownMenuComponent } from "../ui/dropdown-menu";
import type { BasketValues } from "../utils/types";

const BasketListing = ({
  basketData,
  isSidebarOpen,
  viewBasketRoute,
}: {
  basketData: BasketValues;
  isSidebarOpen: boolean;
  viewBasketRoute: string;
}) => {
  const router = useRouter();

  const handleOnBasketClick = () => {
    router.push(viewBasketRoute ?? "/basket");
  };

  return (
    <div className="relative box-border h-auto shrink-0">
      <DropdownMenuComponent
        title={
          <span
            className={`flex cursor-pointer flex-col items-center p-2 lg:flex-row ${
              isSidebarOpen ? "text-white lg:text-grey-old-900" : ""
            }`}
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
        }
        width={"w-auto"}
      >
        <div className="w-80 rounded-lg p-4">
          <h2 className="mb-4 text-lg font-semibold">
            Items ({basketData?.checkoutItems?.length})
          </h2>

          <div className="space-y-4">
            {basketData?.checkoutItems?.map((checkoutItem) => (
              <div
                key={checkoutItem?.id}
                className="flex items-center space-x-4 rounded-lg border p-2"
              >
                <div className="flex size-16 items-center justify-center rounded-lg">
                  <Image
                    src={checkoutItem?.variant?.product?.media?.[0]?.url}
                    alt={
                      checkoutItem?.variant?.product?.media?.[0]?.alt ??
                      checkoutItem?.variant?.product?.name
                    }
                    className="size-full object-contain"
                    width={80}
                    height={80}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium">
                    {checkoutItem?.variant?.product?.name}
                  </h3>
                  <p className="text-xs text-grey-500">
                    {checkoutItem?.variant?.qty}{" "}
                    {checkoutItem?.variant?.qtyMeasurementUnit}{" "}
                    {isNaN(checkoutItem?.variant?.packSize as number)
                      ? `(${checkoutItem?.variant?.packSize})`
                      : ""}
                  </p>
                  <p className="text-sm font-semibold">
                    {formatCurrency(
                      checkoutItem?.undiscountedTotalPrice?.amount,
                      checkoutItem?.undiscountedTotalPrice?.currency
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Button
              className="w-full rounded-full bg-blue-600 py-3 text-white hover:bg-blue-700"
              onClick={handleOnBasketClick}
            >
              View basket
            </Button>
          </div>
        </div>
      </DropdownMenuComponent>
    </div>
  );
};

export default BasketListing;
