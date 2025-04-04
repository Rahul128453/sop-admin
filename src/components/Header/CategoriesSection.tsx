import { ArrowRight } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";

import type { CategoryProps } from "@/lib/types";
import { addOverflowClass, cn } from "@/lib/utils";

interface Props {
  categories: CategoryProps[];
  selectedCategory: string;
  setSelectedCategory: Dispatch<SetStateAction<string>>;
}

const CategoriesSection = ({
  categories,
  selectedCategory,
  setSelectedCategory,
}: Props) => {
  return (
    <>
      <ul className="flex list-none flex-col gap-[5px] p-0 lg:hidden">
        {categories?.map((c) => (
          <li
            key={c.name}
            className="flex w-full items-center justify-between border-b border-grey-new-200 pb-4 pt-6"
            onClick={() => {
              setSelectedCategory(c.name);
            }}
          >
            <p className="text-base leading-heading3 text-pure-black tracking-heading1">
              {c.name}
            </p>
            <div className="flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200">
              <ArrowRight size={14} />
            </div>
          </li>
        ))}
      </ul>
      <ul className="hidden p-0 list-none lg:flex lg:gap-6 xl:gap-8">
        {categories.map((category) => (
          <li
            key={category.name}
            className="leading-heading3 text-pure-black tracking-heading1"
          >
            <span
              className={cn(
                "whitespace-nowrap cursor-pointer",
                selectedCategory === category.name ? "text-red-600" : ""
              )}
              onMouseOver={() => {
                setSelectedCategory(category?.name);
                addOverflowClass();
              }}
            >
              {category?.name}
            </span>
            {/* TODO: commented code as part of this FC-1230 ticket */}
            {/* <Link
              href={`/${category?.slug}`}
              onClick={() => removeOverflowClass()}
              className={cn(
                "whitespace-nowrap",
                selectedCategory === category.name ? "text-red-600" : ""
              )}
              onMouseOver={() => {
                setSelectedCategory(category?.name);
                addOverflowClass();
              }}
            >
              {category?.name}
            </Link> */}
          </li>
        ))}
      </ul>
    </>
  );
};

export default CategoriesSection;
