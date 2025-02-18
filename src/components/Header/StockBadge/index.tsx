import { useMemo } from "react";

import type { StockBadgeType } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StockBadgeProps {
  status?: StockBadgeType;
  className?: string;
  from?: "search";
}
const StockBadge = ({ status, className, from }: StockBadgeProps) => {
  const statusColor = useMemo(() => {
    switch (status) {
      case "Available":
        return "text-success-600";
      case "Back soon":
        return "text-grey-400";
      case "Running low":
        return "text-error-600";
      default:
        return "text-success-600";
    }
  }, [status]);
  return (
    <span
      className={cn(
        "min-h-7 text-ellipsis whitespace-nowrap rounded-md bg-white px-2 py-1 text-xs leading-relaxed shadow",
        statusColor,
        className,
      )}
    >
      {from == "search" ? (
        <>
          <p className="mr-1.5">•</p>
          <p className="text-sm leading-sm">{status || "Available"}</p>
        </>
      ) : (
        status || "Available"
      )}
    </span>
  );
};

export default StockBadge;
