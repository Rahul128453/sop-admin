"use client";

import React from "react";

import useActivityTracker from "@/hooks/useActivityTracker";

export default function ClientRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useActivityTracker();
  return <>{children}</>;
}
