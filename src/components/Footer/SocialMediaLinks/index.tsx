import Image from "next/image";

import Link from "@/components/LinkComponent/linkComponent";
import { cn } from "@/lib/utils";

interface SocialMediaLinksProps {
  socialMedias: {
    imageSrc: string;
    mediaName: string;
    mediaUrl: string;
  }[];
  className?: string;
  wrapperClassName?: string;
  width?: number;
  height?: number;
  isNameVisible?: boolean;
}
const SocialMediaLinks = ({
  socialMedias,
  className,
  wrapperClassName,
  width = 24,
  height = 24,
  isNameVisible = false,
}: SocialMediaLinksProps) => {
  return (
    <div className={cn("flex gap-3", wrapperClassName)}>
      {socialMedias?.map((socialMedia, index) => (
        <Link
          key={`${socialMedia?.mediaName}_${index}`}
          href={socialMedia?.mediaUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          <div className="flex flex-col items-center justify-center gap-y-1">
            <div
              className={cn(
                "flex size-12 items-center justify-center rounded-full bg-blue-200",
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
              <p className="w-max text-xs capitalize text-grey-old-500">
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
