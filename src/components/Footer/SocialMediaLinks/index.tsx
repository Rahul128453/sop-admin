import Image from "next/image";

import Link from "@/components/LinkComponent/linkComponent";

interface SocialMediaLinksProps {
  socialMedias: {
    imageSrc: string;
    mediaName: string;
    mediaUrl: string;
  }[];
}
const SocialMediaLinks = ({ socialMedias }: SocialMediaLinksProps) => {
  return (
    <div className="flex gap-3">
      {socialMedias?.map((socialMedia, index) => (
        <Link
          key={`${socialMedia?.mediaName}_${index}`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          href={socialMedia?.mediaUrl || "#"}
          rel="noopener noreferrer"
          target="_blank"
        >
          <div className="flex flex-col items-center justify-center gap-y-1">
            <div className="flex size-12 items-center justify-center rounded-full bg-blue-200">
              {socialMedia?.imageSrc && (
                <Image
                  width={24}
                  height={24}
                  alt={socialMedia?.mediaName}
                  src={socialMedia?.imageSrc}
                />
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SocialMediaLinks;
