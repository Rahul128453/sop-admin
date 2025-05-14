import Image from "next/image";
import React from "react";

import Link from "@/components/LinkComponent/linkComponent";
import { removeOverflowClass } from "@/lib/utils";

interface LogoProps {
  src: string;
  height: number;
  width: number;
}

const Logo: React.FC<LogoProps> = ({ src, height, width }) => {
  return (
    <div className="block flex-col max-md:ml-0 lg:flex">
      <Link
        href={"/"}
        onClick={() => removeOverflowClass()}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
      >
        {src && (
          <Image
            alt="Simple Online Doctor Logo"
            className="mb-auto box-border shrink-0 overflow-hidden w-auto h-8 lg:w-[106px] object-fill lg:h-[40px]"
            fetchPriority="high"
            height={height}
            priority
            src={src}
            width={width}
          />
        )}
      </Link>
    </div>
  );
};

export default Logo;
