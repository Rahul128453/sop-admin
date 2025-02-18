import Image from "next/image";
import Link from "next/link";
import React from "react";

import { cn } from "@/lib/utils";

interface SocialMediaLinksProps {
  socialMedias: {
    imageSrc: string;
    mediaName: string;
    mediaUrl: string;
  }[];
  className?: string;
  width?: number;
  height?: number;
  isNameVisible?: boolean;
}
const SocialMediaLinks = ({
  socialMedias,
  className,
  width = 24,
  height = 24,
  isNameVisible = false,
}: SocialMediaLinksProps) => {
  return (
    <div className="flex gap-3">
      {socialMedias?.map((socialMedia, index) => (
        <Link
          key={`${socialMedia?.mediaName}_${index}`}
          href={socialMedia?.mediaUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="flex flex-col items-center justify-center gap-y-1">
            <div
              className={cn(
                "flex size-12 items-center justify-center rounded-full border border-grey-100",
                className || "",
              )}
            >
              {socialMedia?.imageSrc && (
                <Image
                  width={width}
                  height={height}
                  alt={socialMedia?.mediaName}
                  src={socialMedia?.imageSrc}
                />
              )}
            </div>
            {isNameVisible && (
              <p className="w-max text-xs capitalize text-grey-500">
                {socialMedia?.mediaName}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SocialMediaLinks;
