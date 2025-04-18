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
  cartLogo,
}: {
  basketData: BasketValues;
  isSidebarOpen: boolean;
  viewBasketRoute: string;
  cartLogo: string;
}) => {
  const router = useRouter();

  const handleOnBasketClick = () => {
    router.push(`${window.location.origin}/${viewBasketRoute ?? "/basket"}`);
  };

  return (
    <div className="relative box-border h-auto shrink-0">
      <DropdownMenuComponent
        title={
          <button
            className={`relative flex cursor-pointer flex-col items-center p-2 lg:flex-row ${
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
            {!!basketData?.checkoutItems?.length && (
              <span className="absolute right-1 top-1 rounded-full bg-red-600 size-3 flex justify-center items-center text-[6.86px] leading-[0.84] tracking-heading2 text-white border-[1.03px] border-white">
                {basketData.checkoutItems.length}
              </span>
            )}
          </button>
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
                <div className="flex size-16 items-center justify-center rounded-lg bg-pure-tertiary">
                  {checkoutItem?.variant?.product?.media?.[0]?.url && (
                    <Image
                      src={
                        checkoutItem?.variant?.product?.media?.[0]?.url || ""
                      }
                      alt={
                        checkoutItem?.variant?.product?.media?.[0]?.alt ??
                        checkoutItem?.variant?.product?.name
                      }
                      className="size-full object-contain"
                      width={80}
                      height={80}
                      priority
                    />
                  )}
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
                  <div className="flex gap-1.5">
                    {checkoutItem?.undiscountedTotalPrice?.net?.amount >
                      checkoutItem?.totalPrice?.net?.amount && (
                      <p className="text-xs-plus font-semibold line-through !text-button-disabled-text">
                        {formatCurrency(
                          checkoutItem?.undiscountedTotalPrice?.net?.amount,
                          checkoutItem?.undiscountedTotalPrice?.net?.currency
                        )}
                      </p>
                    )}
                    <p className="text-xs-plus font-semibold">
                      {formatCurrency(
                        checkoutItem?.totalPrice?.net?.amount,
                        checkoutItem?.totalPrice?.net?.currency
                      )}
                    </p>
                  </div>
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
