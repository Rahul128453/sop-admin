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
            className="w-full border-b border-grey-new-200 pb-4 pt-6"
          >
            <button
              onClick={() => setSelectedCategory(c.name)}
              onFocus={() => setSelectedCategory("")}
              onKeyDown={(e) => {
                if (e.key === "Enter") setSelectedCategory(c.name);
              }}
              className="flex w-full items-center justify-between text-base leading-heading3 text-pure-black tracking-heading1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 cursor-pointer"
            >
              {c.name}
              <div className="flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200">
                <ArrowRight size={14} />
              </div>
            </button>
          </li>
        ))}
      </ul>
      <ul className="hidden p-0 list-none lg:flex lg:gap-6 xl:gap-8">
        {categories.map((category) => (
          <li
            key={category.name}
            className="leading-heading3 text-pure-black tracking-heading1"
          >
            <button
              onClick={() => setSelectedCategory(category.name)}
              onFocus={() => setSelectedCategory("")}
              onKeyDown={(e) => {
                if (e.key === "Enter") setSelectedCategory(category.name);
              }}
              onMouseOver={() => {
                setSelectedCategory(category?.name);
                addOverflowClass();
              }}
              className={cn(
                "whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600",
                selectedCategory === category.name ? "text-red-600" : "",
              )}
            >
              {category?.name}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};
export default CategoriesSection;
