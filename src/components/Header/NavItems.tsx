"use client";

import { LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useEffect,
  useState,
} from "react";

import { DropdownMenuComponent } from "@/components/ui/dropdown-menu";
import { cn, isEmpty } from "@/lib/utils";

import Basket from "./Basket";
import MobileAccountSidebar from "./MobileAccountSidebar";
import type { MyAccountMenuType } from "./types";
import { useAuth } from "../context/AuthContext";
import type { BasketValues } from "../utils/types";

type NavItemProps = {
  isSidebarOpen: boolean;
  myAccountMenu: MyAccountMenuType[];
  isForMobileView?: boolean;
  setSelectedCategory: Dispatch<SetStateAction<string>>;
  loginRoute: string;
  viewBasketRoute: string;
};

const NavItems: React.FC<NavItemProps> = ({
  isSidebarOpen,
  myAccountMenu,
  isForMobileView,
  setSelectedCategory,
  loginRoute = "/login",
  viewBasketRoute = "/basket",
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
        <MobileAccountSidebar myAccountMenu={myAccountMenu} />

        <Basket
          basketData={basketData}
          setBasketData={setBasketData}
          isSidebarOpen={isSidebarOpen}
          viewBasketRoute={viewBasketRoute}
        />
      </div>
    );
  }

  return (
    <>
      <div
        className="hidden lg:flex gap-6 max-md:ml-0 max-md:w-full sm:items-center"
        onMouseEnter={() => setSelectedCategory("")}
      >
        <div className="hidden lg:flex">
          <Image
            loading="lazy"
            src={
              "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F0b4c8c56cea948b58bef07017f16f44f"
            }
            alt="country flag"
            className="box-border aspect-square size-[19px] min-h-5 min-w-5 shrink-0 overflow-hidden object-cover"
            height={16.39}
            width={19}
          />
        </div>
        <div className="relative box-border h-auto shrink-0">
          {isNotLoggedIn ? (
            <Link
              href={loginRoute}
              className={`flex cursor-pointer flex-col items-center lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-old-900" : ""}`}
            >
              <Image
                width={24}
                height={24}
                src="/user.svg"
                className="h-[19px] w-[16.39px]"
                alt="user icon"
              />
            </Link>
          ) : (
            <DropdownMenuComponent
              title={
                <span
                  className={cn(
                    "hidden cursor-pointer flex-col items-center gap-1.5 sm:h-12 sm:rounded-full sm:px-4 sm:py-2 sm:hover:bg-grey-old-100 lg:flex lg:flex-row",
                    isSidebarOpen ? "gap-2 text-white lg:text-grey-old-900" : ""
                  )}
                >
                  <Image
                    width={24}
                    height={24}
                    src="/user.svg"
                    alt="user icon"
                    className="h-[19px] w-[16.39px]"
                  />
                </span>
              }
              width="w-56"
            >
              <div className="hidden rounded-lg lg:block">
                <ul className="space-y-2 border-0 pl-0" key="nav-items">
                  {myAccountMenu?.map(
                    (
                      { icon, label, url, showBadge, showDivider, badgeNumber },
                      index
                    ) => (
                      <li key={`${label}_${index}`}>
                        <div className="flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-old-100">
                          <div className="flex items-center gap-3">
                            <Link href={url ?? ""} className="flex space-x-2">
                              <Image
                                src={icon}
                                alt={label}
                                width={24}
                                height={24}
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
                    )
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
            viewBasketRoute={viewBasketRoute}
          />
        </div>
      </div>
    </>
  );
};

export default NavItems;
