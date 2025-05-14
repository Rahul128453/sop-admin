"use client";

import { LogOut } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useEffect,
  useState,
} from "react";

import { useAuth } from "@/components/context/AuthContext";
import type { MyAccountMenuType } from "@/components/Header/types";
import Link from "@/components/LinkComponent/linkComponent";
import type { BasketValues } from "@/components/utils/types";
import { cn, isEmpty, removeOverflowClass } from "@/lib/utils";

const Basket = dynamic(() => import("@/components/Header/Basket"));
const MobileAccountSidebar = dynamic(
  () => import("@/components/Header/MobileAccountSidebar"),
);
const DropdownMenuComponent = dynamic(() =>
  import("@/components/ui/dropdown-menu").then(
    (res) => res.DropdownMenuComponent,
  ),
);

type NavItemProps = {
  isSidebarOpen: boolean;
  myAccountMenu: MyAccountMenuType[];
  isForMobileView?: boolean;
  setSelectedCategory: Dispatch<SetStateAction<string>>;
  cartLogo: string;
  userLogo: string;
  countryLogo: string;
};

const NavItems: React.FC<NavItemProps> = ({
  isSidebarOpen,
  myAccountMenu,
  isForMobileView,
  setSelectedCategory,
  cartLogo,
  userLogo,
  countryLogo,
}) => {
  const [isNotLoggedIn, setIsNotLoggedIn] = useState(true);
  const [basketData, setBasketData] = useState<BasketValues | null>(null);

  const { user, logout } = useAuth();

  useEffect(() => {
    setIsNotLoggedIn(isEmpty(user));
  }, [user]);

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  if (isForMobileView) {
    return (
      <div className="flex mr-[13px] lg:mr-0 items-center gap-5 lg:hidden">
        <MobileAccountSidebar
          myAccountMenu={myAccountMenu}
          userLogo={userLogo}
        />

        <Basket
          basketData={basketData}
          setBasketData={setBasketData}
          isSidebarOpen={isSidebarOpen}
          cartLogo={cartLogo}
        />
      </div>
    );
  }

  return (
    <>
      <div
        className="hidden lg:flex gap-6 max-md:ml-0 max-md:w-full sm:items-center"
        onMouseEnter={() => {
          setSelectedCategory("");
          removeOverflowClass();
        }}
      >
        <button className="hidden lg:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-full">
          <Image
            src={countryLogo || ""}
            alt="Country logo"
            className="box-border aspect-square size-[19px] min-h-5 min-w-5 shrink-0 overflow-hidden object-cover"
            height={16.39}
            width={19}
            priority
          />
        </button>
        <div className="relative box-border h-auto shrink-0">
          {isNotLoggedIn ? (
            <Link
              href="/login"
              className={`flex cursor-pointer flex-col items-center lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-old-900" : ""} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600`}
            >
              <Image
                width={17}
                height={19}
                src={userLogo || ""}
                alt="user icon"
                priority
              />
            </Link>
          ) : (
            <DropdownMenuComponent
              title={
                <button
                  className={cn(
                    "hidden cursor-pointer h-[19px] flex-col items-center gap-1.5 sm:rounded-full lg:flex lg:flex-row",
                    isSidebarOpen
                      ? "gap-2 text-white lg:text-grey-old-900"
                      : "",
                  )}
                >
                  <Image
                    width={24}
                    height={24}
                    src={userLogo || ""}
                    alt="user icon"
                    className="h-[19px] w-[16.39px]"
                    priority
                  />
                </button>
              }
              width="w-56"
            >
              <div className="hidden rounded-lg lg:block">
                <ul className="space-y-2 border-0 pl-0" key="nav-items">
                  {myAccountMenu?.map(
                    (
                      { icon, label, url, showBadge, showDivider, badgeNumber },
                      index,
                    ) => (
                      <li key={`${label}_${index}`}>
                        <div className="flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-old-100">
                          <div className="flex items-center gap-3">
                            <Link href={url ?? ""} className="flex space-x-2">
                              <Image
                                src={icon || ""}
                                alt={label}
                                width={24}
                                height={24}
                                priority
                              />
                              <span className="text-grey-old-700">{label}</span>
                            </Link>
                          </div>
                          {showBadge && (
                            <span className="ml-auto flex h-6 items-center rounded-full bg-error-old-600 px-2 text-xs font-medium text-white">
                              {badgeNumber}
                            </span>
                          )}
                        </div>
                        {showDivider && <hr className="h-px bg-grey-old-200" />}
                      </li>
                    ),
                  )}
                  <li
                    className="flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-old-100"
                    onClick={handleLogout}
                  >
                    <div className="flex items-center gap-3">
                      <LogOut className="text-grey-old-600" />
                      <span className="text-grey-old-700">Log out</span>
                    </div>
                  </li>
                </ul>
              </div>
            </DropdownMenuComponent>
          )}
        </div>
        <div className="relative box-border h-auto shrink-0">
          <Basket
            basketData={basketData}
            setBasketData={setBasketData}
            isSidebarOpen={isSidebarOpen}
            cartLogo={cartLogo}
          />
        </div>
      </div>
    </>
  );
};

export default NavItems;
