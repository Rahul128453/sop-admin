import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { GenerateTokenResponse } from "@/components/context/constants";
import { toast } from "@/hooks/use-toast";

import type { APIErrorResponse, APIResponse, Cookie } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getAUProductUrl = (drug: string, condition: string) => {
  return `/${condition}/${drug}`?.toLowerCase()?.replaceAll(" ", "-");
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

export const buildApiUrl = (endpoint: string, authFor: string) => {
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

export const handleGetCookie = async (cookieName?: string) => {
  try {
    const res = await fetch(
      `/api/cookie${cookieName ? "?cookieName=" + cookieName : ""}`,
      {
        method: "GET",
      },
    );
    const data = await res.json();
    return data;
  } catch (error) {
    return error;
  }
};

const shouldRefreshToken = (error: APIErrorResponse): boolean => {
  return (
    error.statusCode === 403 &&
    !HAS_API_REFRESH_TOKEN_CHANGED &&
    Boolean(handleGetCookie("refreshToken"))
  );
};

export const handleSetCookie = async (cookieToSet: Cookie) => {
  try {
    await fetch("/api/cookie", {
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
  body: object | null,
  headers: Record<string, string>,
  authFor: string,
): Promise<FetchResponse<T>> => {
  HAS_API_REFRESH_TOKEN_CHANGED = true;

  try {
    // Call the token refresh API
    const generateTokenResponse = await fetchRequest<
      APIResponse<GenerateTokenResponse>
    >(
      "auth/generate-token",
      "POST",
      {
        refresh_token: await handleGetCookie("refreshToken"),
      },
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
      handleSessionExpiration();
      throw new Error("Token refresh failed");
    }

    // Update tokens in Cookies
    handleSetCookie({
      name: "token",
      value: refreshTokenData?.data?.access_token,
    });
    handleSetCookie({
      name: "refreshToken",
      value: refreshTokenData?.data?.refresh_token,
    });
    // Retry the original request with updated headers
    const retryHeaders = {
      ...headers,
      Authorization: `Bearer ${refreshTokenData?.data?.access_token}`,
    };
    return await fetchRequest<T>(endPoint, method, body, authFor, retryHeaders);
  } catch (error) {
    handleSessionExpiration();
    throw error;
  } finally {
    HAS_API_REFRESH_TOKEN_CHANGED = false; // Reset the flag
  }
};

export const handleDeleteCookie = async () => {
  try {
    await fetch("/api/cookie", {
      method: "DELETE",
    });
  } catch (error) {
    return error;
  }
};

// Handle session expiration logic
const handleSessionExpiration = () => {
  handleDeleteCookie();
  localStorage.removeItem("lastActivity");
  toast({
    title: "Session Expired",
    description: "You have been logged out due to token expiration.",
    variant: "destructive",
  });
};

// Flag to track token refresh state
let HAS_API_REFRESH_TOKEN_CHANGED = false;

export const fetchRequest = async <T>(
  endPoint: string,
  method: string,
  body: object | null = null,
  authFor: string,
  headers: Record<string, string> = { "Content-Type": "application/json" },
): Promise<FetchResponse<T>> => {
  const url = buildApiUrl(endPoint, authFor);
  const token = await handleGetCookie("token");

  if (!isEmpty(token.value)) {
    headers = {
      ...headers,
      ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
    };
  }

  try {
    const options: RequestInit = {
      method,
      headers,
      ...(body && { body: JSON.stringify(body) }),
    };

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
    if (shouldRefreshToken(err)) {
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
