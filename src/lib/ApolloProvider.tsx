"use client";

import { ApolloProvider } from "@apollo/client";
import type { ReactNode } from "react";
import React from "react";

import client from "./apollo-client";

interface ApolloProviderWrapperProps {
  children: ReactNode;
}

const ApolloProviderWrapper: React.FC<ApolloProviderWrapperProps> = ({
  children,
}) => {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default ApolloProviderWrapper;
