import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from "@apollo/client";

import { handleGetCookie } from "./utils";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!BASE_URL) {
  throw new Error("❌ Missing NEXT_PUBLIC_API_BASE_URL in .env.local");
}

const httpLink = new HttpLink({
  uri: `${BASE_URL}/graphql/`,
  credentials: "same-origin",
});

export function getLocalToken() {
  return handleGetCookie("token");
}

export function getSessionToken() {
  return typeof window !== "undefined" ? sessionStorage.getItem("token") : null;
}

const authMiddleware = new ApolloLink((operation, forward) => {
  const auth: { authorization?: string | null } = {};

  operation.setContext(async ({ headers = {} }) => {
    if (typeof window !== "undefined") {
      if (await getLocalToken()) {
        auth["authorization"] = `Bearer ${getLocalToken()}`;
      }
      const isRemoteAccess = sessionStorage.getItem("isRemoteAccess");
      if (isRemoteAccess === "true" && getSessionToken()) {
        auth["authorization"] = `Bearer ${getSessionToken()}`;
      }
    }
    return {
      headers: {
        ...headers,
        ...auth,
      },
    };
  });

  return forward(operation).map((response) => response);
});

export const client = new ApolloClient({
  uri: `${BASE_URL}/graphql/`,
  cache: new InMemoryCache(),
  link:
    typeof window === "undefined"
      ? httpLink
      : ApolloLink.from([authMiddleware, httpLink]),
});

export default client;
