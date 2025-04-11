import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
  Observable,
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

export async function getLocalToken() {
  return await handleGetCookie("token");
}

export function getSessionToken() {
  return typeof window !== "undefined" ? sessionStorage.getItem("token") : null;
}

const authMiddleware = new ApolloLink((operation, forward) => {
  return new Observable((observer) => {
    (async () => {
      const authHeaders: Record<string, string> = {};
      let token: string | null = null;

      if (typeof window !== "undefined") {
        const isRemoteAccess = sessionStorage.getItem("isRemoteAccess");
        if (isRemoteAccess === "true") {
          token = getSessionToken();
        } else {
          const localToken = await getLocalToken();
          token = localToken?.value ?? null;
        }

        if (token) {
          authHeaders["authorization"] = `Bearer ${token}`;
        }
      }

      operation.setContext(({ headers = {} }) => ({
        headers: {
          ...headers,
          ...authHeaders,
        },
      }));

      const subscriber = forward(operation).subscribe({
        next: observer.next.bind(observer),
        error: observer.error.bind(observer),
        complete: observer.complete.bind(observer),
      });

      return () => subscriber.unsubscribe();
    })();
  });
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
