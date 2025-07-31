import type { GetContentOptions } from "@builder.io/sdk";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { CookiesGetResponse } from "@/app/api/cookie/route";
import type { GenerateTokenResponse } from "@/components/context/constants";
import type {
  AmountType,
  BasketValues,
  CheckoutItemType,
  SubtotalPriceType,
  TotalPriceType,
} from "@/components/utils/types";
import type {
  APIErrorResponse,
  APIResponse,
  Cookie,
  FetchRequestAPIType,
} from "@/lib/types";

import type { CheckoutsQuery, CustomCheckoutQuery } from "../../saleor/api";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getAUProductUrl = (drug: string, condition: string) => {
  return `/${condition}/${drug}`?.toLowerCase()?.replaceAll(" ", "-");
};

const formatUrl = (url: string) => {
  return url?.toLowerCase()?.replaceAll(" ", "-");
};

export const getAUTreatmentUrl = (condition: string) => {
  const rawPath = `/${formatUrl(condition)}/`;

  // Only strip /users in client-side (where window is defined)
  if (typeof window !== "undefined") {
    const basePath = "/users";
    const currentPath = window.location.pathname;

    // If we're in a /users route and returning a raw path, we want to avoid re-entering /users
    if (currentPath.startsWith(basePath)) {
      return rawPath;
    }
  }

  return rawPath;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isEmpty = (val: any) => {
  if (
    val === undefined ||
    val === null ||
    val === "" ||
    val == 0 ||
    val?.length === 0
  ) {
    return true;
  }
  if (typeof val === "object") {
    return Object.keys(val).length === 0 && val.constructor === Object;
  }
  return false;
};

const buildApiUrl = (endpoint: string, authFor: FetchRequestAPIType) => {
  const baseUrl =
    authFor === "auth"
      ? process.env.NEXT_PUBLIC_AUTH_API_BASE_URL
      : process.env.NEXT_PUBLIC_USER_API_BASE_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_AUTH_API_BASE_URL is not defined");
  }
  return `${baseUrl}${endpoint}`;
};

interface FetchResponse<T> {
  data?: T;
  error?: APIErrorResponse;
  success: boolean;
}

export const handleGetCookie = async (cookieName: string) => {
  try {
    const query = `cookieName=${encodeURIComponent(cookieName)}`;
    const res = await fetch(`/api/cookie/?${query}`, { method: "GET" });
    const data = await res.json();
    return data;
  } catch (error) {
    return error;
  }
};

export const handleGetCookies = async (
  cookiesName: string[],
): Promise<CookiesGetResponse> => {
  try {
    const query = cookiesName
      .map((d) => `cookieName=${encodeURIComponent(d)}`)
      .join("&");
    const res = await fetch(`/api/cookie/?${query}`, { method: "GET" });
    const data = (await res.json()) as CookiesGetResponse;
    return data || [];
  } catch {
    return [];
  }
};

const TOKEN_REFRESH_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

const shouldRefreshToken = async (
  error: APIErrorResponse,
): Promise<boolean> => {
  if (HAS_API_REFRESH_TOKEN_CHANGED) return false;

  const [cookiesData] = await Promise.all([
    handleGetCookies(["token", "refreshToken", "lastTokenRefresh"]),
  ]);

  const [token, refreshToken, lastRefresh] = cookiesData;

  if (!token?.value || !refreshToken?.value) return false;

  const now = Date.now();

  if (lastRefresh?.value) {
    const lastRefreshTime = Number(lastRefresh.value);
    if (
      !isNaN(lastRefreshTime) &&
      now - lastRefreshTime < TOKEN_REFRESH_COOLDOWN_MS
    ) {
      return false;
    }
  }

  return error.statusCode === 401;
};

export const handleSetCookie = async (cookieToSet: Cookie | Cookie[]) => {
  try {
    await fetch("/api/cookie/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cookieToSet }),
    });
  } catch (error) {
    return error;
  }
};

const handleTokenRefresh = async <T>(
  endPoint: string,
  method: string,
  body: Record<string, string | undefined> | null = null,
  headers: Record<string, string>,
  authFor: FetchRequestAPIType,
): Promise<FetchResponse<T>> => {
  HAS_API_REFRESH_TOKEN_CHANGED = true;

  try {
    // Call the token refresh API
    const refreshTokenValue = (await handleGetCookie("refreshToken"))?.value;

    const generateTokenResponse = await fetchRequest<
      APIResponse<GenerateTokenResponse>
    >(
      "auth/generate-token",
      "POST",
      { refresh_token: refreshTokenValue },
      "auth",
    );

    const { data: refreshTokenData, success: refreshTokenSuccess } =
      generateTokenResponse || {};

    // Validate the refresh token response
    if (
      !refreshTokenSuccess ||
      !refreshTokenData?.data?.access_token ||
      !refreshTokenData?.data?.refresh_token
    ) {
      await handleSessionExpiration();
      throw new Error("Token refresh failed");
    }

    // Update tokens in Cookies
    await handleSetCookie([
      {
        name: "token",
        value: refreshTokenData.data.access_token,
      },
      {
        name: "refreshToken",
        value: refreshTokenData.data.refresh_token,
      },
      {
        name: "tokenRefreshedAt",
        value: String(Date.now()),
      },
    ]);

    // Retry the original request with updated headers
    const retryHeaders = {
      ...headers,
      Authorization: `Bearer ${refreshTokenData.data.access_token}`,
    };
    return await fetchRequest<T>(endPoint, method, body, authFor, retryHeaders);
  } catch (error) {
    handleSessionExpiration();
    throw error;
  } finally {
    HAS_API_REFRESH_TOKEN_CHANGED = false;
  }
};

export const handleDeleteCookie = async () => {
  try {
    await fetch("/api/cookie/", {
      method: "DELETE",
    });
  } catch (error) {
    return error;
  }
};

// Handle session expiration logic
const handleSessionExpiration = async () => {
  await handleDeleteCookie();
  localStorage.removeItem("lastActivity");
};

// Flag to track token refresh state
let HAS_API_REFRESH_TOKEN_CHANGED = false;

export const fetchRequest = async <T>(
  endPoint: string,
  method: string,
  body: Record<string, string | undefined> | null = null,
  authFor: FetchRequestAPIType,
  headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-api-key": process.env.NEXT_PUBLIC_API_KEY ?? "",
  },
): Promise<FetchResponse<T>> => {
  let tokenValue = body?.token;

  if (!tokenValue) {
    const token = await handleGetCookie("token");
    tokenValue = token.value;
  }

  if (!isEmpty(tokenValue)) {
    headers = {
      ...headers,
      ...(tokenValue ? { Authorization: `Bearer ${tokenValue}` } : {}),
    };
  }

  try {
    const options: RequestInit = {
      method,
      headers,
      ...(body && { body: JSON.stringify(body) }),
    };

    const url = buildApiUrl(endPoint, authFor);
    const response = await fetch(url, options);
    const data: T = await response.json();

    if (!response.ok) {
      const error: APIErrorResponse = {
        statusCode: response.status,
        message:
          (data as APIErrorResponse)?.message || "An unexpected error occurred",
      };
      throw error;
    }

    return { data, success: true };
  } catch (error) {
    // Ensure error type safety
    const err = error as APIErrorResponse;

    // Handle 401 Unauthorized errors and refresh token logic
    if (await shouldRefreshToken(err)) {
      return await handleTokenRefresh<T>(
        endPoint,
        method,
        body,
        headers,
        authFor,
      );
    }

    return { error: err, success: false };
  }
};

export const getFormattedBasketForNotLoggedIn = (
  data: CustomCheckoutQuery,
): BasketValues => {
  return {
    checkoutId: data?.customCheckout?.id ?? "",
    checkoutItems: data?.customCheckout?.lines as CheckoutItemType[],
    subtotalPrice: data?.customCheckout?.subtotalPrice as SubtotalPriceType,
    serviceCharges: data?.customCheckout?.serviceCharges,
    voucherCode: data?.customCheckout?.voucherCode ?? "",
    discount: data?.customCheckout?.discount as AmountType,
    totalPrice: data?.customCheckout?.totalPrice as TotalPriceType,
    taxLabel: data?.customCheckout?.taxLabel ?? "",
  };
};

export const getFormattedBasketForLoggedIn = (
  data: CheckoutsQuery,
): BasketValues => {
  return {
    checkoutId: data?.customMe?.checkouts?.edges?.[0]?.node?.id ?? "",
    checkoutItems: data?.customMe?.checkouts?.edges?.[0]?.node
      ?.lines as CheckoutItemType[],
    totalPrice: data?.customMe?.checkouts?.edges?.[0]?.node
      ?.totalPrice as TotalPriceType,
    subtotalPrice: data?.customMe?.checkouts?.edges?.[0]?.node
      ?.subtotalPrice as SubtotalPriceType,
    voucherCode: data?.customMe?.checkouts?.edges?.[0]?.node?.voucherCode ?? "",
    discount: data?.customMe?.checkouts?.edges?.[0]?.node
      ?.discount as AmountType,
    taxLabel: data?.customMe?.checkouts?.edges?.[0]?.node?.taxLabel ?? "",
    serviceCharges:
      data?.customMe?.checkouts?.edges?.[0]?.node?.serviceCharges ?? "",
  };
};

export function formatCurrency(value: number, currency: string) {
  if (value < 0 || !currency) return "N/A";
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export const removeOverflowClass = () => {
  document.body.classList.remove("overflow-hidden");
  document.body.classList.remove("custom-blur");
};

export const addOverflowClass = () => {
  document.body.classList.add("overflow-hidden");
  document.body.classList.add("custom-blur");
};

export const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";

export const BUILDER_GET_OPTIONS_SHORT_CACHE: GetContentOptions = {
  cacheSeconds: 60 * 15, // Seconds * Minutes
  cachebust: false,
  cache: true,
  staleCacheSeconds: 60 * 60 * 24, // Seconds * Minutes * Hours
  fetchOptions: {
    next: {
      revalidate: 60 * 15, // Seconds * Minutes
    },
  },
};

export const BUILDER_GET_OPTIONS_LONG_CACHE: GetContentOptions = {
  cacheSeconds: 60 * 60, // Seconds * Minutes
  cachebust: false,
  cache: true,
  staleCacheSeconds: 60 * 60 * 24, // Seconds * Minutes * Hours
  fetchOptions: {
    next: {
      revalidate: 60 * 60, // Seconds * Minutes
    },
  },
};
