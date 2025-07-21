import dynamic from "next/dynamic";
import React from "react";

const AccordionComponent = dynamic(
  () => import("@/components/Footer/AccordionComponent"),
  { ssr: false },
);
import Link from "@/components/LinkComponent/linkComponent";

export interface LinkDatProps {
  linksData: [
    {
      headline: string;
      links: { url: string; title: string }[];
    },
  ];
}

const Links: React.FC<LinkDatProps> = ({ linksData }) => {
  const accordionItems =
    linksData &&
    linksData.length > 0 &&
    linksData.map((category) => ({
      headline: category.headline,
      contentData:
        category.links &&
        Array.isArray(category.links) &&
        category.links.length > 0
          ? category.links.map((link, index) => ({
              index,
              title: link.title,
              url: link.url,
            }))
          : [],
    }));
  return (
    <div>
      <div className="hidden gap-8 sm:flex sm:flex-row sm:justify-between">
        {linksData &&
          linksData.length > 0 &&
          linksData.map((category, index) => (
            <div className="flex w-full flex-col gap-6 py-6" key={index}>
              <div className="text-dark-700 text-xs-plus leading-[1.7]">
                {category.headline}
              </div>

              <ul className="flex flex-col gap-3 pl-0 pr-6">
                {category.links &&
                  category.links.length > 0 &&
                  category.links.map((data, index) => (
                    <li key={index} className="list-none">
                      <Link
                        href={data.url}
                        className="text-dark-900 hover:text-red-600 text-base font-normal leading-[1.7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                      >
                        {data.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
      </div>
      <div className="sm:hidden">
        <AccordionComponent
          accordionItems={(accordionItems && accordionItems) || undefined}
        />
      </div>
    </div>
  );
};

export default Links;
