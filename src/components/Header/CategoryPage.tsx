"use client";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

import Link from "@/components/LinkComponent/linkComponent";
import { cn, getAUTreatmentUrl, removeOverflowClass } from "@/lib/utils";

type CategoryPageProps = {
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
  conditionsAssociateWithCategory: {
    [key: string]: { name: string; url: string }[];
  };
  blogContent?: {
    [key: string]: string;
  };
};

const CategoryPage: React.FC<CategoryPageProps> = ({
  selectedCategory,
  conditionsAssociateWithCategory,
  blogContent,
}) => {
  const COLUMN_MAX_COUNT = 6;

  const subcategories =
    conditionsAssociateWithCategory?.[selectedCategory] || [];

  const isGeneralCategory = selectedCategory
    ?.toLowerCase()
    ?.includes("general");

  return (
    <div
      className={cn(
        "absolute inset-x-6 top-full hidden duration-300 max-w-full rounded-b-2.5xl bg-white px-10 py-8 lg:block",
        selectedCategory
          ? "h-auto max-h-screen opacity-100 z-50"
          : "max-h-0 h-0 py-0 opacity-0 -z-30",
      )}
    >
      <div className="lg::grid-cols-2 block max-w-full gap-5 lg:grid lg:grid-cols-3">
        <div className="hidden lg:block">
          {selectedCategory && (
            <>
              <h2 className="mb-3 text-lg font-normal leading-[25.2px] text-font-quarter tracking-heading4">
                {selectedCategory || "Category"}
              </h2>
              <ul className="space-y-0.5 pl-0 text-grey-old-700">
                {subcategories.length > 0 ? (
                  (isGeneralCategory
                    ? subcategories.slice(
                        0,
                        Math.ceil(subcategories.length / 2),
                      )
                    : subcategories
                  ).map((item, index) => (
                    <li key={index} className=" list-none py-[6.5px]">
                      <Link
                        href={`${getAUTreatmentUrl(item?.url)}`}
                        onClick={() => removeOverflowClass()}
                        className="hover:text-red-600 text-pure-black text-base leading-heading3 tracking-heading1"
                      >
                        {item?.name}
                      </Link>
                    </li>
                  ))
                ) : (
                  <li className="list-none text-grey-old-500">
                    No conditions available.
                  </li>
                )}
              </ul>
            </>
          )}
        </div>

        {isGeneralCategory && subcategories.length > COLUMN_MAX_COUNT && (
          <div className="hidden lg:block">
            <h2 className="invisible mb-3 text-lg font-normal leading-[25.2px] text-font-quarter">
              {selectedCategory || "Category"}
            </h2>
            <ul className="space-y-0.5 pl-0 text-grey-old-700">
              {subcategories?.length > 0 &&
                subcategories
                  .slice(Math.ceil(subcategories.length / 2))
                  .map((item, index) => (
                    <li
                      key={index}
                      className="cursor-pointer list-none py-[6.5px] text-base leading-heading3 text-pure-black hover:text-red-600 tracking-heading1"
                    >
                      <Link
                        href={`${getAUTreatmentUrl(item?.url)}`}
                        onClick={() => removeOverflowClass()}
                        className="hover:text-red-600 text-pure-black text-base leading-heading3 tracking-heading1"
                      >
                        {item?.name}
                      </Link>
                    </li>
                  ))}
            </ul>
          </div>
        )}

        {!isGeneralCategory && (
          <div className="hidden lg:block">
            {/* TODO: commented code as part of this FC-1230 ticket */}
            {/* <h2 className="mb-3 text-lg font-norma tracking-heading4l leading-[25.2px] text-font-quarter">
            Popular Treatments
          </h2>
          <ul className="space-y-0.5 pl-0">
            {Treatments.map((treatment, index) => (
              <li
                key={index}
                className="flex tracking-heading1 list-none items-center gap-2 py-[6.5px] leading-heading3 text-pure-black"
              >
                <span>{treatment}</span>
              </li>
            ))}
          </ul> */}
          </div>
        )}

        {blogContent && (
          <div className="hidden w-fit flex-col gap-8 rounded-[30px] bg-grey-50 px-6 pb-6 pt-8 lg:flex">
            {/* <div className="test-pure-black w-fit rounded-[150px] bg-warning-100 px-4 py-1 leading-heading3">
              {blogContent?.blogTopic}
            </div> */}
            <div className="flex flex-col gap-2">
              <p className="text-2xl font-normal leading-[30px] text-pure-black">
                {blogContent?.title}
              </p>
              <p className="flex items-center gap-3 text-lg leading-[25.2px] text-pure-black">
                {blogContent?.estimatedReadingTime}{" "}
                <Link
                  href={
                    !blogContent?.uri?.startsWith("/")
                      ? `/${blogContent?.uri}`
                      : blogContent?.uri || "#"
                  }
                  onClick={() => removeOverflowClass()}
                >
                  <span className="flex h-8 w-10 items-center justify-center rounded-[32px] bg-blue-200">
                    <ArrowRight size={12} />
                  </span>
                </Link>
              </p>
            </div>
            {blogContent?.image && (
              <Image
                src={blogContent.image}
                alt={blogContent.title || "blog image"}
                className="h-[212px] w-full rounded-2.5xl object-cover"
                width={312}
                height={212}
                priority
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
