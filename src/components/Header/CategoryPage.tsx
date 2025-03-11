"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type CategoryPageProps = {
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
};

const CategoryPage: React.FC<CategoryPageProps> = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  const [selectedSubCategory, setSelectedSubCategory] = useState(false);

  //Todo : Need be api and story to done this static changes
  const categoriesData: Record<string, string[]> = {
    "Women's": [
      "All women’s health",
      "Contraceptive pill",
      "Cystitis",
      "Period delay",
      "Thrush",
    ],
    "Men's": [
      "All men’s health",
      "Erectile dysfunction",
      "Hair loss",
      "Premature ejaculation",
    ],
    "Weight Loss": ["All weight loss"],
    "Sexual Health": [
      "All sexual health",
      "Chlamydia treatment",
      "Contraceptive pill",
      "Erectile dysfunction",
    ],
    Skin: ["Skincare", "Acne", "Eczema/dry skin", "Psoriasis", "Rosacea"],
    Hair: ["Men’s hair loss", "Women’s hair loss"],
    General: ["Vitamins", "First aid", "Sleep aids"],
  };
  const Treatments = [
    "Treatment 1",
    "Treatment 2",
    "Treatment 3",
    "Treatment 4",
  ];
  const Medicines = [
    "Medicines 1",
    "Medicines 2",
    "Medicines 3",
    "Medicines 4",
  ];

  const subcategories = categoriesData[selectedCategory] || [];

  return (
    <div>
      <div className="border-t bg-gray-200"></div>

      <div className="z-10 rounded-b-xl bg-white ">
        <div className="container p-0 lg:px-5 lg:py-8">
          <div className="block gap-8 sm:grid-cols-2 lg:grid lg:grid-cols-3">
            <div className="hidden lg:block">
              <h2 className="mb-4 text-lg font-semibold text-gray-800 sm:text-xl">
                {selectedCategory || "Category"} Health
              </h2>
              <ul className="space-y-2 text-grey-700">
                {subcategories.length > 0 ? (
                  subcategories.map((item, index) => (
                    <li key={index} className="hover:text-blue-600">
                      {item}
                    </li>
                  ))
                ) : (
                  <li className="text-grey-500">Please select a category.</li>
                )}
              </ul>
            </div>

            <div className="hidden lg:block">
              <h2 className="mb-4 text-lg font-semibold text-gray-800">
                Popular Treatments
              </h2>
              <ul className="space-y-2">
                {Treatments.map((treatment, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-grey-700"
                  >
                    <span>{treatment}</span>
                    <span
                      className={`flex items-center ${
                        index === 2
                          ? "text-grey-500"
                          : index === 3
                            ? "text-red-500"
                            : "text-green-500"
                      }`}
                    >
                      <span
                        className={`mr-2 size-2 rounded-full ${
                          index === 2
                            ? "bg-gray-500"
                            : index === 3
                              ? "bg-red-500"
                              : "bg-green-500"
                        }`}
                      ></span>
                      {index === 2
                        ? "Back soon"
                        : index === 3
                          ? "Running low"
                          : "Available"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden justify-center sm:justify-end lg:flex">
              <div className="max-w-xs overflow-hidden rounded-lg bg-white shadow-md">
                <Image
                  src="https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb815ac80464846eebb1a92a6eabe86d6"
                  alt="Probiotics"
                  className="h-44 w-60 object-cover"
                  width={180}
                  height={240}
                />
                <div className="bg-orange-50 p-4">
                  <h3 className="mb-2 text-lg font-semibold text-gray-800">
                    What are probiotics?
                  </h3>
                  <p className="text-sm text-grey-600">
                    6 min read{" "}
                    <span className="ml-1 text-blue-500 hover:underline">
                      ↗
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {selectedSubCategory ? (
              <div className="relative box-border flex shrink-0 flex-col lg:hidden">
                <ul className="flex gap-0 max-lg:flex-col lg:gap-5">
                  <div className="flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0">
                    <div className="flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col">
                      <ChevronLeft className="text-blue-600" />
                      <Link
                        href="#"
                        className={`relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`}
                      >
                        <div
                          className="relative box-border h-auto shrink-0 text-base font-medium text-blue-600"
                          onClick={() => setSelectedSubCategory(false)}
                        >
                          Back
                        </div>
                      </Link>
                    </div>
                  </div>
                  {Medicines.map((item, index) => (
                    <>
                      {index == 0 ? (
                        <div className="flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0">
                          <div className="flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col">
                            <Link
                              href="#"
                              className={`relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`}
                            >
                              <div className="relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900">
                                {item}
                              </div>
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <li
                          key={index}
                          className="flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0"
                        >
                          <div className="flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col">
                            <Link
                              href="#"
                              className={`relative flex cursor-pointer flex-col p-4 pl-0 lg:pl-5 ${
                                selectedCategory === item
                                  ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600"
                                  : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"
                              } max-md:ml-0 max-md:w-full`}
                            >
                              <div className="relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900">
                                {item}
                              </div>
                            </Link>
                          </div>
                        </li>
                      )}
                    </>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="relative box-border flex shrink-0 flex-col lg:hidden">
                <ul className="flex gap-0 max-lg:flex-col lg:gap-5">
                  <div className="flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0">
                    <div
                      className="flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col"
                      onClick={() => setSelectedCategory("")}
                    >
                      <ChevronLeft className="text-blue-600" />
                      <Link
                        href="#"
                        className={`relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`}
                      >
                        <div className="relative box-border h-auto shrink-0 text-base font-medium text-blue-600">
                          Back
                        </div>
                      </Link>
                    </div>
                  </div>
                  {subcategories.map((item, index) => (
                    <>
                      {index == 0 ? (
                        <div className="flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0">
                          <div className="flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col">
                            <Link
                              href="#"
                              className={`relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`}
                            >
                              <div className="relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900">
                                {item}
                              </div>
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <li
                          key={index}
                          onClick={() => {
                            setSelectedSubCategory(true);
                          }}
                          className="flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0"
                        >
                          <div className="flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col">
                            <Link
                              href="#"
                              className={`relative flex cursor-pointer flex-col p-4 pl-0 lg:pl-5 ${
                                selectedCategory === item
                                  ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600"
                                  : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"
                              } max-md:ml-0 max-md:w-full`}
                            >
                              <div className="relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900">
                                {item}
                              </div>
                            </Link>
                          </div>
                          <div className="flex lg:hidden">
                            <ChevronRight className="text-blue-600" />
                          </div>
                        </li>
                      )}
                    </>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
