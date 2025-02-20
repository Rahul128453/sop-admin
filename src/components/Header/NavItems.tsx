"use client";

import { LogOut, ShoppingCart, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { DropdownMenuComponent } from "@/components/ui/dropdown-menu";
import type { MyAccountMenuType } from "@/components/utils/types";
import { cn, isEmpty } from "@/lib/utils";

import { useAuth } from "../context/AuthContext";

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
  // TODO: Implement viewBasketRoute prop here with default value "/basket"
}) => {
  const [isNotLoggedIn, setIsNotLoggedIn] = useState(true);
  const { user, logout } = useAuth();

  useEffect(() => {
    setIsNotLoggedIn(isEmpty(user));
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
              isSidebarOpen ? "text-white lg:text-grey-900" : ""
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
                  isSidebarOpen ? "gap-2 text-white lg:text-grey-900" : ""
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
      <div className="relative box-border h-auto shrink-0">
        <DropdownMenuComponent
          title={
            <span
              className={`flex cursor-pointer flex-col items-center p-2 lg:flex-row ${
                isSidebarOpen ? "text-white lg:text-grey-900" : ""
              }`}
            >
              <ShoppingCart className="mr-2" />
              <p
                className={`${
                  isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden"
                }`}
              >
                Basket
              </p>
            </span>
          }
          width={"w-auto"}
        >
          <div className="w-80 rounded-lg p-4">
            <h2 className="mb-4 text-lg font-semibold">Items (2)</h2>

            <div className="space-y-4">
              {/* Repeatable item component */}
              {[1, 2].map((_, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 rounded-lg border p-2"
                >
                  <div className="flex size-16 items-center justify-center rounded-lg">
                    {/* Placeholder for item image */}
                    <Image
                      src="/path-to-your-image.png"
                      alt="Mounjaro Injection"
                      className="size-full object-contain"
                      width={80}
                      height={80}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium">
                      Mounjaro 0.5mg Injection
                    </h3>
                    <p className="text-xs text-grey-500">1 month (4 doses)</p>
                    <p className="text-sm font-semibold">£195/mo</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              {/* TODO: Implement view basket route that redirects to "/basket" page when clicking on the button */}
              <Button className="w-full rounded-full bg-blue-600 py-3 text-white hover:bg-blue-700">
                View basket
              </Button>
            </div>
          </div>
        </DropdownMenuComponent>
      </div>
    </div>
  );
};

export default NavItem;
