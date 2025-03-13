import Image from "next/image";
import React from "react";

interface CertificateProps {
  certificates: {
    imageSrc: string;
    imageAlt: string;
  }[];
}

const Certificate: React.FC<CertificateProps> = ({ certificates }) => {
  return (
    <div className="flex gap-[15.71px]">
      {certificates &&
        certificates.length > 0 &&
        certificates.map((icon, index) => (
          <div
            key={index}
            className="flex h-6 flex-col max-md:ml-0 max-md:w-auto"
          >
            {icon?.imageSrc && (
              <Image
                loading="lazy"
                src={icon?.imageSrc || ""}
                alt={icon?.imageAlt || ""}
                className="box-border aspect-auto h-6 min-h-5 w-full min-w-5 shrink-0 overflow-hidden object-contain"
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
