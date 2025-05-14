"use client";
import Link from "next/link";
import type { LinkProps } from "next/link";
import type { HTMLAttributeAnchorTarget, ReactNode } from "react";
import { useEffect, useState } from "react";

type CustomLinkProps = LinkProps & {
  className?: string;
  onClick?: () => void;
  children: ReactNode;
  target?: HTMLAttributeAnchorTarget | undefined;
  rel?: string | undefined;
};

export default function LinkComponent({
  children,
  target,
  rel,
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
      <a {...props} href={baseOrigin + props.href} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <Link {...props} prefetch={false}>
      {children}
    </Link>
  );
}
