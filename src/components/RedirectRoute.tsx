"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import React from "react";

import { handleSetCookie } from "@/lib/utils";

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
  const pathname = usePathname();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user && !EXCLUDED_PATHS.includes(pathname)) {
      handleSetCookie({
        name: "redirectPath",
        value: pathname,
      });
    }
  }, [loading, pathname, user]);

  return <>{children}</>;
};

export default RedirectRoute;
