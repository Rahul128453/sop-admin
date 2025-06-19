import Image from "next/image";
import { usePathname } from "next/navigation";

import Link from "@/components/LinkComponent/linkComponent";
import { cn } from "@/lib/utils";

const NavItem = ({
  url,
  icon,
  label,
  showBadge,
  showDivider,
  badgeNumber,
}: {
  url: string;
  icon: string;
  label: string;
  showBadge?: boolean;
  showDivider?: boolean;
  badgeNumber?: number;
}) => {
  const pathName = usePathname();
  const isActive = pathName.includes(url);

  return (
    <li className={showDivider ? "border-b border-button-tertiary-stroke" : ""}>
      <Link
        href={url ?? ""}
        className={cn(
          "nav-link group flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-old-100",
          isActive ? "selected" : "",
        )}
      >
        <div className="flex items-center gap-3">
          <Image
            width={24}
            height={24}
            src={icon}
            alt={label}
            className="nav-icon"
          />
          <span
            className={cn(
              "group-hover:text-font-primary",
              isActive ? "text-font-primary" : "text-font-tertiary",
            )}
          >
            {label}
          </span>
        </div>
        {showBadge && (
          <span className="ml-auto flex h-6 items-center rounded-full bg-error-old-600 px-2 text-xs font-medium text-white">
            {badgeNumber}
          </span>
        )}
      </Link>
    </li>
  );
};

export default NavItem;
