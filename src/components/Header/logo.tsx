import Image from "next/image";
import Link from "next/link";
import React from "react";

interface LogoProps {
  src: string;
  height: number;
  width: number;
}

const Logo: React.FC<LogoProps> = ({ src, height, width }) => {
  return (
    <div className="block flex-col max-md:ml-0 lg:flex">
      <Link href={"/"}>
        {src && (
          <Image
            loading="lazy"
            src={src}
            alt="Company Logo"
            className="mb-auto box-border shrink-0 overflow-hidden h-6 w-[192px] object-fill"
            height={height}
            width={width}
          />
        )}
      </Link>
    </div>
  );
};

export default Logo;
