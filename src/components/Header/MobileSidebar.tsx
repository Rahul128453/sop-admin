import { ArrowRight, ChevronLeft, X } from "lucide-react";
import dynamic from "next/dynamic";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";

import Logo from "@/components/Header/logo";
import Link from "@/components/LinkComponent/linkComponent";
import {
  cn,
  // TODO: Updated when we implemented popular treatments
  // getAUProductUrl,
  getAUTreatmentUrl,
  removeOverflowClass,
} from "@/lib/utils";

const CategoriesSection = dynamic(
  () => import("@/components/Header/CategoriesSection"),
);

const MobileSidebar = ({
  isSidebarOpen,
  logoUrl,
  categories,
  conditionsAssociateWithCategory,
  setOpen,
}: {
  isSidebarOpen: boolean;
  logoUrl: string;
  categories: { name: string; slug: string }[];
  conditionsAssociateWithCategory: {
    [key: string]: { name: string; url: string }[];
  };
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const [selectedCategory, setSelectedCategory] = useState("");

  const listHeadingClassName =
    "py-2 pr-2 text-xs-plus leading-[22.1px] text-font-quarter tracking-heading1";

  const listItemClassName =
    "border-grey-new-200 flex w-full items-center justify-between border-b";

  // TODO: commented code as part of this FC-1230 ticket
  // const treatments = ["Mounjaro", "Wegovy", "Saxenda"];

  const conditions = conditionsAssociateWithCategory?.[selectedCategory] || [];

  const handleBack = () => {
    if (selectedCategory) {
      removeOverflowClass();
      setSelectedCategory("");
    }
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedCategory("");
    removeOverflowClass();
  };

  // TODO: commented code as part of this FC-1230 ticket
  // const popularTreatments = (
  //   // TODO: Updated when we implemented popular treatments
  //   <ul className="flex list-none flex-col gap-[5px] p-0 lg:hidden">
  //     <p className={listHeadingClassName}>Popular treatments</p>
  //     {treatments.map((p) => (
  //       <li key={p} className={cn(listItemClassName, "py-[13.5px]")}>
  //         <Link
  //           // TODO: Updated when we implemented popular treatments
  //           // href={`${getAUProductUrl(p.name, selectedCondition)}`} // TODO : finalizing url once we get the confirm url how we need to redirect
  //           href={"/"}
  //           onClick={() => removeOverflowClass()}
  //           className="text-base leading-[20.8px] text-pure-black tracking-heading1"
  //         >
  //           {p}
  //         </Link>
  //         <div className="flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200">
  //           <ArrowRight size={14} />
  //         </div>
  //       </li>
  //     ))}
  //   </ul>
  // );

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex h-dvh -translate-x-full flex-col overflow-y-auto bg-grey-200 px-4 py-6 transition-all duration-300",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full",
      )}
    >
      <div className="mt-[22px] flex w-full justify-between px-2">
        <Logo src={logoUrl || ""} height={24} width={192} />
        <X onClick={handleClose} />
      </div>
      <div
        className={cn(
          "grow overflow-auto px-2",
          !selectedCategory ? "mt-[52px]" : "mt-[28px]",
        )}
      >
        {selectedCategory ? (
          <div className="flex flex-col gap-6">
            <ul className="flex list-none flex-col p-0 lg:hidden">
              <p className={listHeadingClassName}>{selectedCategory}</p>

              {conditions.map((sc) => (
                <Link
                  key={sc?.url}
                  href={getAUTreatmentUrl(sc?.url)}
                  onClick={() => removeOverflowClass()}
                  className="border-grey-new-200 w-full border-b pb-4 pt-6"
                >
                  <li className="flex items-center justify-between text-base tracking-heading1 leading-[20.8px] text-pure-black">
                    {sc?.name}
                    <div className="flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200">
                      <ArrowRight size={14} />
                    </div>
                  </li>
                </Link>
              ))}
              {!conditions?.length && (
                <li
                  className={cn(
                    listItemClassName,
                    "pb-4 pt-6 text-base leading-[20.8px] text-pure-black",
                  )}
                >
                  No Conditions available.
                </li>
              )}
            </ul>
            {/* TODO: commented code as part of this FC-1230 ticket */}
            {/* {popularTreatments} */}
          </div>
        ) : (
          <CategoriesSection
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        )}
      </div>
      {selectedCategory && (
        <div onClick={handleBack} className="">
          <button
            type="button"
            className="flex w-full items-center justify-end gap-2"
          >
            <ChevronLeft size={20} className="mt-1 text-dark-700" />
            <span className="leading-[1.7] text-dark-700 underline tracking-heading1">
              Back
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileSidebar;
