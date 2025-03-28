import Image from "next/image";
import React from "react";

import { cn } from "@/lib/utils";

interface CertificateProps {
  certificates: {
    imageSrc: string;
    imageAlt: string;
    height: "Full" | "Medium" | "Small";
  }[];
}

const Certificate: React.FC<CertificateProps> = ({ certificates }) => {
  return (
    <div className="flex h-7 items-center gap-4">
      {certificates &&
        certificates.length > 0 &&
        certificates.map((icon, index) => (
          <div
            key={index}
            className={cn(
              "flex flex-col items-center max-md:ml-0 max-md:w-auto",
              icon.height === "Full" && "h-9",
              icon.height === "Medium" && "h-6",
              icon.height === "Small" && "h-4"
            )}
          >
            {icon?.imageSrc && (
              <Image
                loading="lazy"
                src={icon?.imageSrc || ""}
                alt={icon?.imageAlt || ""}
                className={cn(
                  "box-border aspect-auto min-h-3 w-full min-w-5 shrink-0 overflow-hidden object-contain",
                  icon.height === "Full" && "h-9",
                  icon.height === "Medium" && "h-6",
                  icon.height === "Small" && "h-4"
                )}
                height={24}
                width={100}
              />
            )}
          </div>
        ))}
    </div>
  );
};

export default Certificate;
