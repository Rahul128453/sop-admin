import type { PurchaseTypeEnum } from "../../../saleor/api";

export type AmountType = {
  amount: number;
  currency: string;
};
export type PriceType = {
  net: AmountType;
};
export type PaymentType = "applePay" | "paypal" | "gpay";
export type ProductType = "Prescription" | "Non-prescription";
export type CheckoutItemType = {
  id: string;
  variant: {
    id: string;
    qty: number;
    qtyMeasurementUnit: string;
    strength: string;
    strengthMeasurementUnit: string;
    packSize: number | string;
    product: {
      name: string;
      productType: {
        name: ProductType;
      };
      conditions: {
        name: string;
      }[];
      media: {
        alt: string;
        url: string;
        id: string;
      }[];
    };
  };
  assessmentSubmissionId: string;
  undiscountedTotalPrice: SubtotalPriceType;
  totalPrice: SubtotalPriceType;
  purchaseType: PurchaseTypeEnum;
  assessmentFormId: string;
};
export type SummaryType = {
  timeStampText: string;
  paymentOptions: {
    icon: string;
    paymentType: PaymentType;
  }[];
  paymentMethodIcons: {
    icon: string;
    iconAlt: string;
    bgColor?: string;
  }[];
  disclaimer: string;
  timeStamp: string;
  onGoingCheckInHelperText: string;
  consultationFeeHelperText: string;
};
export type EmptyBasketType = {
  heading: string;
  secondaryButtonUrl: string;
  loginButtonUrl: string;
  subHeading: string;
  secondaryButton: string;
  loginButtonText: string;
};
export type TotalPriceType = {
  gross: AmountType;
  tax: AmountType;
};
export type SubtotalPriceType = {
  net: AmountType;
  tax: AmountType;
};
export interface BasketValues {
  checkoutItems: CheckoutItemType[];
  checkoutId: string;
  subtotalPrice: SubtotalPriceType;
  voucherCode: string;
  discount: AmountType;
  totalPrice: TotalPriceType;
  taxLabel: string;
  serviceCharges: string;
}
export interface BasketListingProps {
  basketContent: {
    emptyBasket: EmptyBasketType;
    title?: string;
    summary: SummaryType;
  };
}
export interface BasketSummaryProps {
  content?: SummaryType;
}
export interface EmptyBasketProps {
  content?: EmptyBasketType;
}
