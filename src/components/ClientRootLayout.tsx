"use client";

import React from "react";

import { Toaster } from "@/components/ui/toaster";
import useActivityTracker from "@/hooks/useActivityTracker";
import ApolloProviderWrapper from "@/lib/ApolloProvider";

export default function ClientRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useActivityTracker();
  return (
    <ApolloProviderWrapper>
      <main>{children}</main>
      <Toaster />
    </ApolloProviderWrapper>
  );
}
