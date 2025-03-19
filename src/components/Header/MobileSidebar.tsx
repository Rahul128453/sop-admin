import { ArrowRight, ChevronLeft, X } from "lucide-react";
import Link from "next/link";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";

import { cn, getAUProductUrl } from "@/lib/utils";

import CategoriesSection from "./CategoriesSection";
import Logo from "./logo";

const listHeadingClassName =
  "py-2 pr-2 text-xs-plus leading-[22.1px] text-font-quarter";
const listItemClassName =
  "border-grey-new-200 flex w-full items-center justify-between border-b";

const MobileSidebar = ({
  isSidebarOpen,
  logoUrl,
  categories,
  conditionsAssociateWithCategory,
  productsAssociateWithCondition,
  setOpen,
}:
{
  isSidebarOpen: boolean;
  logoUrl: string;
  categories: { name: string; slug: string }[];
  conditionsAssociateWithCategory: { [key: string]: string[] };
  productsAssociateWithCondition: {
    [key: string]: { name: string; slug: string }[];
  };
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const [selectedCondition, setSelectedCondition] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const conditions = conditionsAssociateWithCategory?.[selectedCategory] || [];

  const handleBack = () => {
    if (selectedCondition) {
      setSelectedCondition("");
    } else if (selectedCategory) {
      document.body.classList.remove('overflow-hidden')
      setSelectedCategory("");
    }
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedCategory("");
    document.body.classList.remove('overflow-hidden')
    setSelectedCondition("");
  };
  const products = productsAssociateWithCondition?.[selectedCondition];

  const popularTreatments = (
    <ul className="flex list-none flex-col gap-[5px] p-0 lg:hidden">
      <p className={listHeadingClassName}>Popular treatments</p>
      {products?.map((p) => (
        <li key={p.name} className={cn(listItemClassName, "py-[13.5px]")}>
          <Link
            href={`${getAUProductUrl(p.name, selectedCondition)}`} // TODO : finalizing url once we get the confirm url how we need to redirect
            className="text-base leading-[20.8px] text-pure-black"
          >
            {p.name}
          </Link>

          <div className="flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200">
            <ArrowRight size={14} />
          </div>
        </li>
      ))}
    </ul>
  );

  const conditionList = selectedCondition ? (
    <div className="flex flex-col gap-6">
      <ul className="flex list-none flex-col gap-[5px] p-0 lg:hidden">
        <p className={listHeadingClassName}>
          {selectedCategory} / {selectedCondition}
        </p>
        {products?.map((p) => (
          <li key={p.name} className={cn(listItemClassName, "py-[13.5px]")}>
            <Link
              href={`${getAUProductUrl(p.name, selectedCondition)}`} // TODO : finalizing url once we get the confirm url how we need to redirect
              className="text-base leading-[20.8px] text-pure-black"
            >
              {p.name}
            </Link>

            <div className="flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200">
              <ArrowRight size={14} />
            </div>
          </li>
        ))}
      </ul>
      {popularTreatments}
    </div>
  ) : (
    <ul className="flex list-none flex-col p-0 lg:hidden">
      <p className={listHeadingClassName}>{selectedCategory}</p>

      {conditions.map((sc) => (
        <li
          key={sc}
          onClick={() => setSelectedCondition(sc)}
          className={cn(listItemClassName, "pb-4 pt-6")}
        >
          <p className="text-base leading-[20.8px] text-pure-black">{sc}</p>
          <div className="flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200">
            <ArrowRight size={14} />
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex h-dvh -translate-x-full flex-col overflow-y-auto bg-grey-200 px-4 py-6 transition-all duration-300",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="mt-[22px] flex w-full justify-between px-2">
        <Logo
          src={logoUrl}
          height={24}
          width={192}
        />
        <X onClick={handleClose} />
      </div>
      <div
        className={cn(
          "grow overflow-auto px-2",
          !selectedCategory && !selectedCondition ? "mt-[52px]" : "mt-[28px]"
        )}
      >
        {selectedCategory ? (
          conditionList
        ) : (
          <CategoriesSection
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        )}
      </div>
      {(selectedCategory || selectedCondition) && (
        <div onClick={handleBack} className="">
          <button
            type="button"
            className="flex w-full items-center justify-end gap-2"
          >
            <ChevronLeft size={20} className="mt-1 text-dark-700" />
            <span className="leading-[1.7] text-dark-700 underline">Back</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileSidebar;
