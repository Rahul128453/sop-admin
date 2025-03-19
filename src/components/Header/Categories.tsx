import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import type { CategoryProps } from "@/lib/types";
import { cn } from "@/lib/utils";

type CategoriesProps = {
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
  isSidebarOpen: boolean;
  categories: CategoryProps[];
};

const Categories: React.FC<CategoriesProps> = ({
  selectedCategory,
  setSelectedCategory,
  isSidebarOpen,
  categories,
}) => {
  return (
    <nav className="flex flex-col max-lg:ml-0 max-md:w-full">
      <div className="relative box-border flex shrink-0 flex-col">
        <ul className="flex gap-0 max-lg:flex-col sm:gap-5">
          {categories &&
            categories.length > 0 &&
            categories.map((item, index) => (
              <li
                key={index}
                className="flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0"
              >
                <div className="flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col">
                  <div className="flex lg:hidden">
                    <Image
                      width={40}
                      height={40}
                      className="rounded-md"
                      src={
                        "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F6c019ee1fdb14c1fb4bb59c0a78af768"
                      }
                      alt={""}
                    />
                  </div>
                  {isSidebarOpen ? (
                    <Link
                      href="#"
                      className={`relative flex cursor-pointer flex-col p-4 pl-0 lg:hidden lg:pl-5 ${
                        selectedCategory === item?.name
                          ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600"
                          : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"
                      } max-md:ml-0 max-md:w-full`}
                      onClick={() => {
                        setSelectedCategory(item?.name);
                      }}
                    >
                      <div className="relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900">
                        {item?.name}
                      </div>
                    </Link>
                  ) : (
                    <Link
                      href={`${item?.slug}`}
                      className={cn(
                        "relative hidden cursor-pointer flex-col pr-4 pt-4 pl-4 max-md:ml-0 max-md:w-full lg:flex h-0 lg:h-14",
                        selectedCategory === item?.name
                          ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600"
                          : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"
                      )}
                      onMouseOver={() => {
                        setSelectedCategory(item?.name);
                        document.body.classList.add("overflow-hidden");
                      }}
                    >
                      <div className="relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900">
                        {item?.name}
                      </div>
                    </Link>
                  )}
                </div>
                <div className="flex lg:hidden">
                  <ChevronRight className="text-blue-600" />
                </div>
              </li>
            ))}
        </ul>
      </div>
    </nav>
  );
};

export default Categories;
