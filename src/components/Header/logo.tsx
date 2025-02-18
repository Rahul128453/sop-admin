import Image from "next/image";
import Link from "next/link";
import React from "react";

interface LogoProps {
  src: string;
  height: number;
  width: number;
  mobileLogoUrl: string;
  isSidebarOpen: boolean;
}

const Logo: React.FC<LogoProps> = ({
  src,
  height,
  width,
  mobileLogoUrl,
  isSidebarOpen,
}) => {
  return (
    <div className="block flex-col max-md:ml-0 lg:flex">
      <Link href={"/"}>
        {src && (
          <Image
            loading="lazy"
            src={isSidebarOpen ? mobileLogoUrl : src || ""}
            alt="Company Logo"
            className="mb-auto box-border shrink-0 overflow-hidden"
            height={height}
            width={width}
          />
        )}
      </Link>
    </div>
  );
};

export default Logo;
