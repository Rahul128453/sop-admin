import { ChevronRight } from "lucide-react";
import Image from "next/image";
import React from "react";

import Link from "@/components/LinkComponent/linkComponent";

interface ContentSectionProps {
  textForAdviceSupportSection: string;
  textForAdviceSupportUrl: string;
}
const ContentSection: React.FC<ContentSectionProps> = ({
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
}) => {
  return (
    <section className="flex flex-row gap-5 py-4 max-md:ml-0 max-md:w-full sm:gap-0 lg:flex-col">
      <div className="flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col">
        <div className="flex lg:hidden">
          <Image
            width={40}
            height={40}
            className="rounded-md"
            src={
              "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F6c019ee1fdb14c1fb4bb59c0a78af768"
            }
            alt={"image"}
            priority
          />
        </div>
        <Link
          href={textForAdviceSupportUrl || ""}
          className="relative box-border h-auto shrink-0 font-medium text-grey-old-900"
        >
          {textForAdviceSupportSection}
        </Link>
      </div>

      <div className="flex lg:hidden">
        <ChevronRight className="text-blue-600" />
      </div>
    </section>
  );
};

export default ContentSection;
