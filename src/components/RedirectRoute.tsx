"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import React from "react";

import { handleSetCookie, normalizePath } from "@/lib/utils";

import { useAuth } from "./context/AuthContext";

interface RedirectRouteProps {
  children: React.ReactNode;
}

const EXCLUDED_PATHS = [
  "/login",
  "/forgot-password",
  "/check-email",
  "/reset-password",
  "/account-suspended",
  "/account-reinstated",
  "/expire-link",
  "/success-email",
  "/register",
  "/",
];

const RedirectRoute: React.FC<RedirectRouteProps> = ({ children }) => {
  const pathnameFromHook = usePathname();
  const { user, loading } = useAuth();

  useEffect(() => {
    const setRedirectPath = async () => {
      const rawPath =
        typeof window !== "undefined"
          ? window.location.pathname
          : pathnameFromHook;

      const currentPath = normalizePath(rawPath);

      if (!user && !EXCLUDED_PATHS.includes(currentPath)) {
        await handleSetCookie({
          name: "redirectPath",
          value: encodeURI(currentPath),
        });
      }
    };

    if (!loading) {
      setRedirectPath();
    }
  }, [loading, pathnameFromHook, user]);

  return <>{children}</>;
};

export default RedirectRoute;
