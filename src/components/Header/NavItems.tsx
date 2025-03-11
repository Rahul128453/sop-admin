"use client";

import { LogOut, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";

import { DropdownMenuComponent } from "@/components/ui/dropdown-menu";
import { cn, handleGetCookie, isEmpty } from "@/lib/utils";

import Basket from "./Basket";
import type { MyAccountMenuType } from "./types";
import { useAuth } from "../context/AuthContext";
import type { BasketValues } from "../utils/types";

type NavItemProps = {
  isSidebarOpen: boolean;
  myAccountMenu: MyAccountMenuType[];
  loginRoute?: string;
  viewBasketRoute?: string;
};

const NavItem: React.FC<NavItemProps> = ({
  isSidebarOpen,
  myAccountMenu,
  loginRoute = "/login",
  viewBasketRoute = "/basket",
}) => {
  const [isNotLoggedIn, setIsNotLoggedIn] = useState(true);
  const { user, logout } = useAuth();
  const [basketData, setBasketData] = useState<BasketValues | null>(null);

  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = await handleGetCookie("token");
      setIsNotLoggedIn(isEmpty(user) || isEmpty(token.value));
    };

    checkAuthStatus();
  }, [user]);

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  return (
    <div className="flex max-md:ml-0 max-md:w-full sm:items-center">
      <div className="hidden p-3 lg:flex">
        <Image
          loading="lazy"
          src={
            "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F0b4c8c56cea948b58bef07017f16f44f"
          }
          alt="country flag"
          className="box-border aspect-square size-6 min-h-5 min-w-5 shrink-0 overflow-hidden object-cover"
          height={24}
          width={24}
        />
      </div>
      <div className="relative box-border h-auto shrink-0">
        {isNotLoggedIn ? (
          <Link
            href={loginRoute}
            className={`flex cursor-pointer flex-col items-center p-2 lg:flex-row ${
              isSidebarOpen ? "text-white lg:text-grey-old-900" : ""
            }`}
          >
            <User className={`${isSidebarOpen ? "mr-0" : "mr-2"}`} />
            <span
              className={`${
                isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden"
              }`}
            >
              <p className="hidden lg:block">Log in</p>
              <p className="block lg:hidden">Sign up</p>
            </span>
          </Link>
        ) : (
          <DropdownMenuComponent
            title={
              <span
                className={cn(
                  "flex cursor-pointer flex-col items-center gap-1.5 sm:h-12 sm:rounded-full sm:px-4 sm:py-2 sm:hover:bg-grey-100 lg:flex-row",
                  isSidebarOpen ? "gap-2 text-white lg:text-grey-old-900" : ""
                )}
              >
                <User />
                <p
                  className={
                    isSidebarOpen
                      ? "text-xs font-medium sm:text-base"
                      : "hidden"
                  }
                >
                  My account
                </p>
              </span>
            }
            width={"w-56"}
          >
            <div className="rounded-lg">
              <ul className="space-y-2 border-0 pl-0">
                {myAccountMenu?.map(
                  ({
                    icon,
                    label,
                    url,
                    showBadge,
                    showDivider,
                    badgeNumber,
                  }) => (
                    <>
                      <li
                        key={label}
                        className="flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-100"
                      >
                        <div className="flex items-center gap-3">
                          <Link href={url ?? ""} className="flex space-x-2">
                            <Image
                              src={icon}
                              alt={label}
                              width={24}
                              height={24}
                            />
                            <span className="text-grey-700">{label}</span>
                          </Link>
                        </div>
                        {showBadge && (
                          <span className="ml-auto flex h-6 items-center rounded-full bg-error-600 px-2 text-xs font-medium text-white">
                            {badgeNumber}
                          </span>
                        )}
                      </li>
                      {showDivider && <hr className="h-px bg-grey-200" />}
                    </>
                  )
                )}
                <li
                  className="flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-100"
                  onClick={handleLogout}
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="text-grey-600" />
                    <span className="text-grey-700">Log out</span>
                  </div>
                </li>
              </ul>
            </div>
          </DropdownMenuComponent>
        )}
      </div>

      <Basket
        basketData={basketData}
        setBasketData={setBasketData}
        isSidebarOpen={isSidebarOpen}
        viewBasketRoute={viewBasketRoute}
      />
    </div>
  );
};

export default NavItem;
