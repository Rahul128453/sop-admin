import Image from "next/image";
import Link from "next/link";
import React from "react";

import { removeOverflowClass } from "@/lib/utils";

interface LogoProps {
  src: string;
  height: number;
  width: number;
}

const Logo: React.FC<LogoProps> = ({ src, height, width }) => {
  return (
    <div className="block flex-col max-md:ml-0 lg:flex">
      <Link href={"/"} onClick={() => removeOverflowClass()}>
        {src && (
          <Image
            loading="lazy"
            src={src}
            alt="Company Logo"
            className="mb-auto box-border shrink-0 overflow-hidden w-fit h-[18.47px] lg:w-24 object-fill lg:h-[22.16px]"
            height={height}
            width={width}
          />
        )}
      </Link>
    </div>
  );
};

export default Logo;
