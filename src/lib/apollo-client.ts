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

const authMiddleware = new ApolloLink((operation, forward) => {
  return new Observable((observer) => {
    (async () => {
      const authHeaders: Record<string, string> = {};
      const localToken = await handleGetCookie("token");
      const token = localToken?.value ?? null;

      if (token) {
        authHeaders["authorization"] = `Bearer ${token}`;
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
