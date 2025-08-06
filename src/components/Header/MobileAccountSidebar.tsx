import { LogOut, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useAuth } from "@/components/context/AuthContext";
import type { MyAccountMenuType } from "@/components/Header/types";
import Link from "@/components/LinkComponent/linkComponent";
import { cn, isEmpty } from "@/lib/utils";

const MobileAccountSidebar = ({
  myAccountMenu,
  userLogo,
  setApplyBlur,
}: {
  myAccountMenu: MyAccountMenuType[];
  userLogo: string;
  setApplyBlur: (applyBlur: boolean) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isNotLoggedIn, setIsNotLoggedIn] = useState(true);

  const { user, logout } = useAuth();

  const pathName = usePathname();

  useEffect(() => {
    setIsNotLoggedIn(isEmpty(user));
  }, [user]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    if (isOpen) {
      timeoutId = setTimeout(() => {
        setApplyBlur(true);
      }, 10);
    } else {
      timeoutId = setTimeout(() => {
        setApplyBlur(false);
      }, 60);
    }
    return () => clearTimeout(timeoutId);
  }, [isOpen]);

  const handleLogout = () => {
    setIsOpen(false);
    logout();
  };

  return (
    <>
      {isNotLoggedIn ? (
        <Link href="/login/">
          <Image
            width={24}
            height={24}
            src={userLogo || ""}
            alt="user icon"
            className="!h-[20px] !w-[17px] aspect-[0.85]"
            priority
            fetchPriority="high"
          />
        </Link>
      ) : (
        <button type="button" onClick={() => setIsOpen(true)}>
          <Image
            width={24}
            height={24}
            src={userLogo || ""}
            alt="user icon"
            className="h-[19px] w-[16.39px]"
            priority
            fetchPriority="high"
          />
        </button>
      )}
      <div
        className={cn(
          "fixed inset-0 z-50 flex h-dvh -translate-x-full flex-col items-start bg-white p-6 transition-all duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="w-full grow">
          <div className="mb-[19.5px] mt-[23.5px] flex w-full justify-between">
            <p className="text-xl font-normal leading-[25px] text-pure-black">
              My Account
            </p>
            <X size={24} onClick={() => setIsOpen(false)} />
          </div>
          <ul className="flex list-none flex-col p-0">
            {myAccountMenu?.map((option) => (
              <li key={option.label}>
                <Link
                  href={option.url}
                  className={cn(
                    "nav-link flex items-center gap-2 border-b py-6",
                    pathName.includes(option.url)
                      ? "text-font-primary selected"
                      : "text-font-tertiary",
                  )}
                >
                  <Image
                    src={option.icon || ""}
                    alt="icon"
                    width={20}
                    height={20}
                    className="nav-icon"
                  />
                  {option.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={handleLogout}
          type="button"
          className="mb-2 flex w-full gap-2 border-t border-grey-200 pb-2 pt-6 text-base font-normal leading-heading3 text-font-tertiary"
        >
          <LogOut />
          Log out
        </button>
      </div>
    </>
  );
};

export default MobileAccountSidebar;
