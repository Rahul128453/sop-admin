"use client";
import Link from "next/link";
import type { LinkProps } from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

type CustomLinkProps = LinkProps & {
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

export default function LinkComponent({
  children,
  className,
  onClick,
  ...props
}: CustomLinkProps) {
  const [baseOrigin, setBaseOrigin] = useState<string>("");

  useEffect(() => {
    const isInsideUsersBasePath =
      window.location.pathname.startsWith("/users/");
    if (isInsideUsersBasePath) {
      setBaseOrigin(window.location.origin);
    }
  }, []);

  if (baseOrigin && !(props.href as string)?.startsWith("https")) {
    return (
      <a
        {...props}
        href={baseOrigin + props.href}
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link {...props} prefetch={false} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
