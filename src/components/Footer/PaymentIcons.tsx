import Image from "next/image";
import React from "react";

interface PaymentIconsProps {
  paymentIcons: {
    imageSrc: string;
    imageAlt: string;
  }[];
}

const PaymentIcons: React.FC<PaymentIconsProps> = ({ paymentIcons }) => {
  return (
    <div className="flex justify-start gap-3 sm:justify-end">
      {paymentIcons &&
        paymentIcons.length > 0 &&
        paymentIcons.map((icon, index) => (
          <div
            key={index}
            className="flex h-6 w-[34px] flex-col rounded border border-grey-200 p-1 max-md:ml-0"
          >
            {icon.imageSrc && (
              <Image
                loading="lazy"
                src={icon.imageSrc}
                alt={icon.imageAlt}
                className="!relative box-border aspect-auto h-4 min-h-3 w-auto shrink-0 overflow-hidden"
                fill
                objectFit="contain"
                objectPosition="relative"
              />
            )}
          </div>
        ))}
    </div>
  );
};

export default PaymentIcons;
