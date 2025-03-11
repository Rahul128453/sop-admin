import Link from "next/link";
import React from "react";

import AccordionComponent from "@/components/Footer/AccordionComponent";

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
      content: `
			<ul>
				${
          category.links && category.links.length > 0
            ? category.links
                .map(
                  (link, index) =>
                    `<li className='mb-4 last:mb-0 list-none pl-0' href="${link.url} key={${index}}>${link.title}</li>`
                )
                .join("")
            : ""
        }
			</ul>
		`,
    }));
  return (
    <div>
      <div className="hidden gap-8 sm:flex sm:flex-row sm:justify-between">
        {linksData &&
          linksData.length > 0 &&
          linksData.map((category, index) => (
            <div className="flex w-full flex-col gap-5" key={index}>
              <h2 className="text-xl font-medium leading-7 text-grey-500">
                {category.headline}
              </h2>
              <div>
                <ul className="flex flex-col gap-4 pl-0">
                  {category.links &&
                    category.links.length > 0 &&
                    category.links.map((data, index) => (
                      <li key={index} className="list-none">
                        <Link
                          href={data.url}
                          className="text-base font-normal leading-base text-grey-old-900"
                        >
                          {data.title}
                        </Link>
                      </li>
                    ))}
                  {index === 3 ? (
                    <p className="text-sm font-normal text-grey-400">
                      © Copyright {new Date().getFullYear()}
                    </p>
                  ) : null}
                </ul>
              </div>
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
