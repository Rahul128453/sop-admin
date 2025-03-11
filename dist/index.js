"use client";

// #style-inject:#style-inject
function styleInject(css, { insertAt } = {}) {
  if (!css || typeof document === "undefined") return;
  const head = document.head || document.getElementsByTagName("head")[0];
  const style = document.createElement("style");
  style.type = "text/css";
  if (insertAt === "top") {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }
  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

// src/app/globals.css
styleInject('@tailwind base;\n@tailwind components;\n@tailwind utilities;\nhtml {\n  scroll-behavior: smooth;\n}\n.pr-do-not-use-dbff-a-179hcsm {\n  display: none;\n}\ndiv.pr-do-not-use-baee-a-1bhhqx0 {\n  justify-content: start !important;\n}\n.pr-do-not-use-adfb-a-fgur50 {\n  margin-top: 15px;\n}\ndiv.pr-do-not-use-baee-a-x7t9kj {\n  width: 150px;\n}\n@layer utilities {\n  .text-balance {\n    text-wrap: balance;\n  }\n  .no-scrollbar::-webkit-scrollbar {\n    display: none;\n  }\n  .no-scrollbar {\n    -ms-overflow-style: none;\n    scrollbar-width: none;\n  }\n}\n@layer base {\n  :root {\n    --background: 0 0% 100%;\n    --foreground: 240 10% 3.9%;\n    --card: 0 0% 100%;\n    --card-foreground: 240 10% 3.9%;\n    --popover: 0 0% 100%;\n    --popover-foreground: 240 10% 3.9%;\n    --primary: 240 5.9% 10%;\n    --primary-foreground: 0 0% 98%;\n    --secondary: 240 4.8% 95.9%;\n    --secondary-foreground: 240 5.9% 10%;\n    --muted: 240 4.8% 95.9%;\n    --muted-foreground: 240 3.8% 46.1%;\n    --accent: 240 4.8% 95.9%;\n    --accent-foreground: 240 5.9% 10%;\n    --destructive: 0 84.2% 60.2%;\n    --destructive-foreground: 0 0% 98%;\n    --border: 240 5.9% 90%;\n    --input: 240 5.9% 90%;\n    --ring: 240 10% 3.9%;\n    --chart-1: 12 76% 61%;\n    --chart-2: 173 58% 39%;\n    --chart-3: 197 37% 24%;\n    --chart-4: 43 74% 66%;\n    --chart-5: 27 87% 67%;\n    --radius: 0.5rem;\n  }\n  .dark {\n    --background: 240 10% 3.9%;\n    --foreground: 0 0% 98%;\n    --card: 240 10% 3.9%;\n    --card-foreground: 0 0% 98%;\n    --popover: 240 10% 3.9%;\n    --popover-foreground: 0 0% 98%;\n    --primary: 0 0% 98%;\n    --primary-foreground: 240 5.9% 10%;\n    --secondary: 240 3.7% 15.9%;\n    --secondary-foreground: 0 0% 98%;\n    --muted: 240 3.7% 15.9%;\n    --muted-foreground: 240 5% 64.9%;\n    --accent: 240 3.7% 15.9%;\n    --accent-foreground: 0 0% 98%;\n    --destructive: 0 62.8% 30.6%;\n    --destructive-foreground: 0 0% 98%;\n    --border: 240 3.7% 15.9%;\n    --input: 240 3.7% 15.9%;\n    --ring: 240 4.9% 83.9%;\n    --chart-1: 220 70% 50%;\n    --chart-2: 160 60% 45%;\n    --chart-3: 30 80% 55%;\n    --chart-4: 280 65% 60%;\n    --chart-5: 340 75% 55%;\n  }\n  *,\n  *::before,\n  *::after {\n    @apply box-border;\n  }\n  body {\n    @apply m-0 p-0;\n  }\n  .gradient-div:after {\n    @apply absolute inset-x-0 top-1/2 h-[325px] rounded-full blur-[170px];\n    content: "";\n    background: -moz-radial-gradient(center, ellipse cover, rgba(44, 106, 239, 0.3) 0%, rgba(125, 185, 232, 0) 100%);\n    background: -webkit-gradient(radial, center center, 0px, center center, 100%, color-stop(0%, rgba(44, 106, 239, 0.3)), color-stop(100%, rgba(125, 185, 232, 0)));\n    background: -webkit-radial-gradient(center, ellipse cover, rgba(44, 106, 239, 0.3) 0%, rgba(125, 185, 232, 0) 100%);\n    background: -o-radial-gradient(center, ellipse cover, rgba(44, 106, 239, 0.3) 0%, rgba(125, 185, 232, 0) 100%);\n    background: -ms-radial-gradient(center, ellipse cover, rgba(44, 106, 239, 0.3) 0%, rgba(125, 185, 232, 0) 100%);\n    background:\n      radial-gradient(\n        ellipse at center,\n        rgba(44, 106, 239, 0.3) 0%,\n        rgba(125, 185, 232, 0) 100%);\n    filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#4d2c6aef", endColorstr="#007db9e8", GradientType=1);\n  }\n  ol,\n  ul,\n  menu {\n    list-style: initial;\n    margin: initial;\n    padding: revert;\n  }\n  ol {\n    list-style: auto;\n  }\n}\ndiv.pac-container {\n  display: flex;\n  flex-direction: column;\n  background-color: #ffffff;\n  padding: 4px;\n  gap: 2px;\n  border-radius: 12px;\n  border: none;\n  box-shadow:\n    0px 8px 40px 0px #0000000a,\n    0px 2px 5px 0px #0000000d,\n    0px 0px 2px 0px #00000026;\n}\ndiv.pac-container:after {\n  content: none !important;\n}\ndiv.pac-item {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  text-align: left;\n  background-color: #ffffff;\n  padding: 10px 16px;\n  border-radius: 8px;\n  border: none;\n  font-size: 16px !important;\n  font-family: "DM Sans", sans-serif !important;\n  width: 100%;\n}\ndiv.pac-item-query,\ndiv.pac-item span {\n  font-size: 16px !important;\n  font-weight: 400 !important;\n  font-family: "DM Sans", sans-serif !important;\n}\ndiv.pac-item:hover {\n  background-color: #f2f4f7 !important;\n  text-decoration: underline !important;\n}\ndiv.pac-item::after {\n  content: "+";\n  font-size: 20px;\n  opacity: 0;\n  transition: opacity 0.2s ease-in-out;\n  position: absolute;\n  right: 16px;\n}\ndiv.pac-item:hover::after {\n  opacity: 1;\n}\n.pac-icon,\n.pac-icon-marker {\n  display: none !important;\n}\n');

// src/components/ui/toast.tsx
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva } from "class-variance-authority";
import { X } from "lucide-react";
import * as React2 from "react";

// src/lib/utils.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// src/hooks/use-toast.ts
import * as React from "react";
var TOAST_LIMIT = 1;
var TOAST_REMOVE_DELAY = 1e6;
var count = 0;
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}
var toastTimeouts = /* @__PURE__ */ new Map();
var addToRemoveQueue = (toastId) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }
  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId
    });
  }, TOAST_REMOVE_DELAY);
  toastTimeouts.set(toastId, timeout);
};
var reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT)
      };
    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map(
          (t) => t.id === action.toast.id ? { ...t, ...action.toast } : t
        )
      };
    case "DISMISS_TOAST": {
      const { toastId } = action;
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast2) => {
          addToRemoveQueue(toast2.id);
        });
      }
      return {
        ...state,
        toasts: state.toasts.map(
          (t) => t.id === toastId || toastId === void 0 ? {
            ...t,
            open: false
          } : t
        )
      };
    }
    case "REMOVE_TOAST":
      if (action.toastId === void 0) {
        return {
          ...state,
          toasts: []
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId)
      };
  }
};
var listeners = [];
var memoryState = { toasts: [] };
function dispatch(action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}
function toast({ ...props }) {
  const id = genId();
  const update = (props2) => dispatch({
    type: "UPDATE_TOAST",
    toast: { ...props2, id }
  });
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });
  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      }
    }
  });
  return {
    id,
    dismiss,
    update
  };
}
function useToast() {
  const [state, setState] = React.useState(memoryState);
  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);
  return {
    ...state,
    toast,
    dismiss: (toastId) => dispatch({ type: "DISMISS_TOAST", toastId })
  };
}

// src/lib/utils.ts
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
var getAUProductUrl = (drug, condition) => {
  return `/${condition}/${drug}`?.toLowerCase()?.replaceAll(" ", "-");
};
var isEmpty = (val) => {
  if (val === void 0 || val === null || val === "" || val == 0 || val?.length === 0) {
    return true;
  }
  if (typeof val === "object") {
    return Object.keys(val).length === 0 && val.constructor === Object;
  }
  return false;
};
var buildApiUrl = (endpoint, authFor) => {
  const baseUrl = authFor === "auth" ? process.env.NEXT_PUBLIC_AUTH_API_BASE_URL : process.env.NEXT_PUBLIC_USER_API_BASE_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_AUTH_API_BASE_URL is not defined");
  }
  return `${baseUrl}${endpoint}`;
};
var handleGetCookie = async (cookieName) => {
  try {
    const res = await fetch(
      `/api/cookie${cookieName ? "?cookieName=" + cookieName : ""}`,
      {
        method: "GET"
      }
    );
    const data = await res.json();
    return data;
  } catch (error) {
    return error;
  }
};
var shouldRefreshToken = (error) => {
  return error.statusCode === 403 && !HAS_API_REFRESH_TOKEN_CHANGED && Boolean(handleGetCookie("refreshToken"));
};
var handleSetCookie = async (cookieToSet) => {
  try {
    await fetch("/api/cookie", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ cookieToSet })
    });
  } catch (error) {
    return error;
  }
};
var handleTokenRefresh = async (endPoint, method, body, headers, authFor) => {
  HAS_API_REFRESH_TOKEN_CHANGED = true;
  try {
    const generateTokenResponse = await fetchRequest(
      "auth/generate-token",
      "POST",
      {
        refresh_token: await handleGetCookie("refreshToken")
      },
      "auth"
    );
    const { data: refreshTokenData, success: refreshTokenSuccess } = generateTokenResponse || {};
    if (!refreshTokenSuccess || !refreshTokenData?.data?.access_token || !refreshTokenData?.data?.refresh_token) {
      handleSessionExpiration();
      throw new Error("Token refresh failed");
    }
    handleSetCookie({
      name: "token",
      value: refreshTokenData?.data?.access_token
    });
    handleSetCookie({
      name: "refreshToken",
      value: refreshTokenData?.data?.refresh_token
    });
    const retryHeaders = {
      ...headers,
      Authorization: `Bearer ${refreshTokenData?.data?.access_token}`
    };
    return await fetchRequest(endPoint, method, body, authFor, retryHeaders);
  } catch (error) {
    handleSessionExpiration();
    throw error;
  } finally {
    HAS_API_REFRESH_TOKEN_CHANGED = false;
  }
};
var handleDeleteCookie = async () => {
  try {
    await fetch("/api/cookie", {
      method: "DELETE"
    });
  } catch (error) {
    return error;
  }
};
var handleSessionExpiration = () => {
  handleDeleteCookie();
  localStorage.removeItem("lastActivity");
  toast({
    title: "Session Expired",
    description: "You have been logged out due to token expiration.",
    variant: "destructive"
  });
};
var HAS_API_REFRESH_TOKEN_CHANGED = false;
var fetchRequest = async (endPoint, method, body = null, authFor, headers = { "Content-Type": "application/json" }) => {
  const url = buildApiUrl(endPoint, authFor);
  const token = await handleGetCookie("token");
  if (!isEmpty(token.value)) {
    headers = {
      ...headers,
      ...token.value ? { Authorization: `Bearer ${token.value}` } : {}
    };
  }
  try {
    const options = {
      method,
      headers,
      ...body && { body: JSON.stringify(body) }
    };
    const response = await fetch(url, options);
    const data = await response.json();
    if (!response.ok) {
      const error = {
        statusCode: response.status,
        message: data?.message || "An unexpected error occurred"
      };
      throw error;
    }
    return { data, success: true };
  } catch (error) {
    const err = error;
    if (shouldRefreshToken(err)) {
      return await handleTokenRefresh(
        endPoint,
        method,
        body,
        headers,
        authFor
      );
    }
    return { error: err, success: false };
  }
};
var getFormattedBasketForNotLoggedIn = (data) => {
  return {
    checkoutId: data?.customCheckout?.id ?? "",
    checkoutItems: data?.customCheckout?.lines,
    subtotalPrice: data?.customCheckout?.subtotalPrice,
    serviceCharges: data?.customCheckout?.serviceCharges,
    voucherCode: data?.customCheckout?.voucherCode ?? "",
    discount: data?.customCheckout?.discount,
    totalPrice: data?.customCheckout?.totalPrice,
    taxLabel: data?.customCheckout?.taxLabel ?? ""
  };
};
var getFormattedBasketForLoggedIn = (data) => {
  return {
    checkoutId: data?.customMe?.checkouts?.edges?.[0]?.node?.id ?? "",
    checkoutItems: data?.customMe?.checkouts?.edges?.[0]?.node?.lines,
    totalPrice: data?.customMe?.checkouts?.edges?.[0]?.node?.totalPrice,
    subtotalPrice: data?.customMe?.checkouts?.edges?.[0]?.node?.subtotalPrice,
    voucherCode: data?.customMe?.checkouts?.edges?.[0]?.node?.voucherCode ?? "",
    discount: data?.customMe?.checkouts?.edges?.[0]?.node?.discount,
    taxLabel: data?.customMe?.checkouts?.edges?.[0]?.node?.taxLabel ?? "",
    serviceCharges: data?.customMe?.checkouts?.edges?.[0]?.node?.serviceCharges ?? ""
  };
};
function formatCurrency(value, currency) {
  if (value < 0 || !currency) return "N/A";
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

// src/components/ui/toast.tsx
import { jsx } from "react/jsx-runtime";
var ToastProvider = ToastPrimitives.Provider;
var ToastViewport = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Viewport,
  {
    ref,
    className: cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    ),
    ...props
  }
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;
var toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
var Toast = React2.forwardRef(({ className, variant, ...props }, ref) => {
  return /* @__PURE__ */ jsx(
    ToastPrimitives.Root,
    {
      ref,
      className: cn(toastVariants({ variant }), className),
      ...props
    }
  );
});
Toast.displayName = ToastPrimitives.Root.displayName;
var ToastAction = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Action,
  {
    ref,
    className: cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      className
    ),
    ...props
  }
));
ToastAction.displayName = ToastPrimitives.Action.displayName;
var ToastClose = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Close,
  {
    ref,
    className: cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      className
    ),
    "toast-close": "",
    ...props,
    children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
  }
));
ToastClose.displayName = ToastPrimitives.Close.displayName;
var ToastTitle = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Title,
  {
    ref,
    className: cn("text-sm font-semibold", className),
    ...props
  }
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;
var ToastDescription = React2.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  ToastPrimitives.Description,
  {
    ref,
    className: cn("text-sm opacity-90", className),
    ...props
  }
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

// src/components/ui/toaster.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
function Toaster() {
  const { toasts } = useToast();
  return /* @__PURE__ */ jsxs(ToastProvider, { children: [
    toasts.map(function({ id, title, description, action, ...props }) {
      return /* @__PURE__ */ jsxs(Toast, { ...props, children: [
        /* @__PURE__ */ jsxs("div", { className: "grid gap-1", children: [
          title && /* @__PURE__ */ jsx2(ToastTitle, { children: title }),
          description && /* @__PURE__ */ jsx2(ToastDescription, { children: description })
        ] }),
        action,
        /* @__PURE__ */ jsx2(ToastClose, {})
      ] }, id);
    }),
    /* @__PURE__ */ jsx2(ToastViewport, {})
  ] });
}

// src/hooks/useActivityTracker.ts
import { useRouter as useRouter2 } from "next/navigation";
import { useEffect as useEffect3 } from "react";

// src/components/context/AuthContext.tsx
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect as useEffect2,
  useState as useState2
} from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
var AuthContext = createContext(void 0);
var AuthProvider = ({
  children
}) => {
  const [user, setUser] = useState2(null);
  const [loading, setLoading] = useState2(true);
  const router = useRouter();
  useEffect2(() => {
    const initializeUserData = async () => {
      try {
        const data = await handleGetCookie("authUser");
        if (data?.value) {
          setUser(data.value);
        }
      } catch (error) {
        setLoading(false);
        return error;
      } finally {
        setLoading(false);
      }
    };
    initializeUserData();
  }, []);
  const logout = useCallback(async () => {
    try {
      const token = await handleGetCookie("token");
      if (!token?.value) {
        throw new Error("Token not found. Unable to log out.");
      }
      await fetchRequest(
        "auth/logout",
        "POST",
        {
          user_id: user?.id,
          token: token.value
        },
        "auth"
      );
      setUser(null);
      handleDeleteCookie();
      localStorage.removeItem("authUser");
      localStorage.removeItem("lastActivity");
      router.push("/login");
    } catch {
      toast({
        title: "Request Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive"
      });
    }
  }, [user, router]);
  return /* @__PURE__ */ jsx3(AuthContext.Provider, { value: { user, loading, logout }, children });
};
var useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// src/hooks/useActivityTracker.ts
var useActivityTracker = () => {
  const router = useRouter2();
  const { logout } = useAuth();
  useEffect3(() => {
    const updateLastActivity = () => {
      localStorage.setItem("lastActivity", (/* @__PURE__ */ new Date()).toISOString());
    };
    const checkInactivity = () => {
      const lastActivity = localStorage.getItem("lastActivity");
      if (lastActivity) {
        const diffMs = Math.abs(
          (/* @__PURE__ */ new Date()).getTime() - new Date(lastActivity).getTime()
        );
        const minutesInactive = Math.floor(diffMs / (1e3 * 60));
        if (minutesInactive >= 30) {
          localStorage.removeItem("lastActivity");
          logout();
        }
      }
    };
    updateLastActivity();
    document.addEventListener("mousemove", updateLastActivity);
    document.addEventListener("click", updateLastActivity);
    const interval = setInterval(checkInactivity, 1e3);
    return () => {
      document.removeEventListener("mousemove", updateLastActivity);
      document.removeEventListener("click", updateLastActivity);
      clearInterval(interval);
    };
  }, [logout, router]);
};
var useActivityTracker_default = useActivityTracker;

// src/lib/ApolloProvider.tsx
import { ApolloProvider } from "@apollo/client";

// src/lib/apollo-client.ts
import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache
} from "@apollo/client";
var BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
if (!BASE_URL) {
  throw new Error("\u274C Missing NEXT_PUBLIC_API_BASE_URL in .env.local");
}
var httpLink = new HttpLink({
  uri: `${BASE_URL}/graphql/`,
  credentials: "same-origin"
});
function getLocalToken() {
  return handleGetCookie("token");
}
function getSessionToken() {
  return typeof window !== "undefined" ? sessionStorage.getItem("token") : null;
}
var authMiddleware = new ApolloLink((operation, forward) => {
  const auth = {};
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
        ...auth
      }
    };
  });
  return forward(operation).map((response) => response);
});
var client = new ApolloClient({
  uri: `${BASE_URL}/graphql/`,
  cache: new InMemoryCache(),
  link: typeof window === "undefined" ? httpLink : ApolloLink.from([authMiddleware, httpLink])
});
var apollo_client_default = client;

// src/lib/ApolloProvider.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
var ApolloProviderWrapper = ({
  children
}) => {
  return /* @__PURE__ */ jsx4(ApolloProvider, { client: apollo_client_default, children });
};
var ApolloProvider_default = ApolloProviderWrapper;

// src/components/ClientRootLayout.tsx
import { jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
function ClientRootLayout({
  children
}) {
  useActivityTracker_default();
  return /* @__PURE__ */ jsxs2(ApolloProvider_default, { children: [
    /* @__PURE__ */ jsx5("main", { children }),
    /* @__PURE__ */ jsx5(Toaster, {})
  ] });
}

// src/components/MarkerComponent.tsx
import markerSDK from "@marker.io/browser";
import { useEffect as useEffect4 } from "react";
var PROJECT_ID = process.env.NEXT_PUBLIC_MARKER_PROJECT_ID ?? "";
var MarkerComponent = () => {
  useEffect4(() => {
    markerSDK.loadWidget({
      project: PROJECT_ID
    });
  }, []);
  return null;
};
var MarkerComponent_default = MarkerComponent;

// src/components/RedirectRoute.tsx
import { usePathname } from "next/navigation";
import { useEffect as useEffect5 } from "react";
import { Fragment, jsx as jsx6 } from "react/jsx-runtime";
var EXCLUDED_PATHS = [
  "/login",
  "/forgot-password",
  "/check-email",
  "/reset-password",
  "/account-suspended",
  "/account-reinstated",
  "/expire-link",
  "/success-email",
  "/register",
  "/"
];
var RedirectRoute = ({ children }) => {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  useEffect5(() => {
    if (loading) return;
    if (!user && !EXCLUDED_PATHS.includes(pathname)) {
      handleSetCookie({
        name: "redirectPath",
        value: pathname
      });
    }
  }, [loading, pathname, user]);
  return /* @__PURE__ */ jsx6(Fragment, { children });
};
var RedirectRoute_default = RedirectRoute;

// src/components/Footer/FooterMain.tsx
import { Mail, Phone } from "lucide-react";
import Image4 from "next/image";
import Link3 from "next/link";

// src/components/Footer/Certificate.tsx
import Image from "next/image";
import { jsx as jsx7 } from "react/jsx-runtime";
var Certificate = ({ certificates }) => {
  return /* @__PURE__ */ jsx7("div", { className: "flex gap-5", children: certificates && certificates.length > 0 && certificates.map((icon, index) => /* @__PURE__ */ jsx7(
    "div",
    {
      className: "flex h-6 flex-col max-md:ml-0 max-md:w-auto",
      children: icon?.imageSrc && /* @__PURE__ */ jsx7(
        Image,
        {
          loading: "lazy",
          src: icon?.imageSrc || "",
          alt: icon?.imageAlt || "",
          className: "box-border aspect-auto h-6 min-h-5 w-full min-w-5 shrink-0 overflow-hidden object-contain",
          height: 24,
          width: 100
        }
      )
    },
    index
  )) });
};
var Certificate_default = Certificate;

// src/components/Footer/Links.tsx
import Link from "next/link";

// src/components/Footer/AccordionComponent/index.tsx
import parse from "html-react-parser";

// src/components/ui/accordion.tsx
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown, Minus, Plus } from "lucide-react";
import * as React4 from "react";
import { Fragment as Fragment2, jsx as jsx8, jsxs as jsxs3 } from "react/jsx-runtime";
var Accordion = AccordionPrimitive.Root;
var AccordionItem = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx8(
  AccordionPrimitive.Item,
  {
    ref,
    className: cn("border-t border-gray-200", className),
    ...props
  }
));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = React4.forwardRef(
  ({
    className,
    children,
    isAccordionIconDefault = true,
    chevronColor = "rgb(102, 112, 133)",
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx8(AccordionPrimitive.Header, { className: "flex", children: /* @__PURE__ */ jsxs3(
      AccordionPrimitive.Trigger,
      {
        ref,
        className: cn(
          "flex flex-1 items-center justify-between py-4 text-base font-medium leading-base text-grey-old-900 transition-all md:text-xl md:leading-[28px] text-left",
          className,
          isAccordionIconDefault ? "[&[data-state=open]>svg]:rotate-180" : "[&[data-state=closed]>#minusicon]:hidden [&[data-state=open]>#plusicon]:hidden"
        ),
        ...props,
        children: [
          children,
          isAccordionIconDefault ? /* @__PURE__ */ jsx8(
            ChevronDown,
            {
              color: chevronColor,
              className: "size-4 shrink-0 transition-transform duration-200 md:size-5"
            }
          ) : /* @__PURE__ */ jsxs3(Fragment2, { children: [
            /* @__PURE__ */ jsx8(
              Minus,
              {
                id: "minusicon",
                color: "rgb(102, 112, 133)",
                className: "size-4 shrink-0 transition-transform duration-200 data-[state=closed]:hidden md:size-5"
              }
            ),
            /* @__PURE__ */ jsx8(
              Plus,
              {
                id: "plusicon",
                color: "rgb(102, 112, 133)",
                className: "size-4 shrink-0 transition-transform duration-200 data-[state=open]:hidden md:size-5"
              }
            )
          ] })
        ]
      }
    ) });
  }
);
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;
var AccordionContent = React4.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsx8(
  AccordionPrimitive.Content,
  {
    ref,
    className: "overflow-hidden text-sm font-normal leading-sm text-grey-600 transition-all md:text-base md:leading-base",
    ...props,
    children: /* @__PURE__ */ jsx8("div", { className: cn("pb-4 pt-0", className), children })
  }
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

// src/components/Footer/AccordionComponent/index.tsx
import { jsx as jsx9, jsxs as jsxs4 } from "react/jsx-runtime";
function AccordionComponent({
  accordionItems,
  isAccordionIconDefault = true
}) {
  return /* @__PURE__ */ jsx9(Accordion, { type: "single", collapsible: true, children: accordionItems && accordionItems.length > 0 && accordionItems.map((item, index) => {
    return /* @__PURE__ */ jsxs4(
      AccordionItem,
      {
        value: `accordion-item-${index}`,
        className: "h-full",
        children: [
          /* @__PURE__ */ jsx9(
            AccordionTrigger,
            {
              id: `accordion-item-${index + 1}`,
              "aria-description": `Trigger to open content of - ${item.headline}`,
              isAccordionIconDefault,
              children: item.headline
            }
          ),
          /* @__PURE__ */ jsx9(
            AccordionContent,
            {
              "aria-labelledby": `accordion-item-${index + 1}`,
              className: "[&_a]:text-blue-600 [&_a]:underline",
              children: parse(item.content)
            }
          )
        ]
      },
      `accordion-item-${index}`
    );
  }) });
}

// src/components/Footer/Links.tsx
import { jsx as jsx10, jsxs as jsxs5 } from "react/jsx-runtime";
var Links = ({ linksData }) => {
  const accordionItems = linksData && linksData.length > 0 && linksData.map((category) => ({
    headline: category.headline,
    content: `
			<ul>
				${category.links && category.links.length > 0 ? category.links.map(
      (link, index) => `<li className='mb-4 last:mb-0 list-none pl-0' href="${link.url} key={${index}}>${link.title}</li>`
    ).join("") : ""}
			</ul>
		`
  }));
  return /* @__PURE__ */ jsxs5("div", { children: [
    /* @__PURE__ */ jsx10("div", { className: "hidden gap-8 sm:flex sm:flex-row sm:justify-between", children: linksData && linksData.length > 0 && linksData.map((category, index) => /* @__PURE__ */ jsxs5("div", { className: "flex w-full flex-col gap-5", children: [
      /* @__PURE__ */ jsx10("h2", { className: "text-xl font-medium leading-7 text-grey-500", children: category.headline }),
      /* @__PURE__ */ jsx10("div", { children: /* @__PURE__ */ jsxs5("ul", { className: "flex flex-col gap-4 pl-0", children: [
        category.links && category.links.length > 0 && category.links.map((data, index2) => /* @__PURE__ */ jsx10("li", { className: "list-none", children: /* @__PURE__ */ jsx10(
          Link,
          {
            href: data.url,
            className: "text-base font-normal leading-base text-grey-old-900",
            children: data.title
          }
        ) }, index2)),
        index === 3 ? /* @__PURE__ */ jsxs5("p", { className: "text-sm font-normal text-grey-400", children: [
          "\xA9 Copyright ",
          (/* @__PURE__ */ new Date()).getFullYear()
        ] }) : null
      ] }) })
    ] }, index)) }),
    /* @__PURE__ */ jsx10("div", { className: "sm:hidden", children: /* @__PURE__ */ jsx10(
      AccordionComponent,
      {
        accordionItems: accordionItems && accordionItems || void 0
      }
    ) })
  ] });
};
var Links_default = Links;

// src/components/Footer/PaymentIcons.tsx
import Image2 from "next/image";
import { jsx as jsx11 } from "react/jsx-runtime";
var PaymentIcons = ({ paymentIcons }) => {
  return /* @__PURE__ */ jsx11("div", { className: "flex justify-start gap-3 sm:justify-end", children: paymentIcons && paymentIcons.length > 0 && paymentIcons.map((icon, index) => /* @__PURE__ */ jsx11(
    "div",
    {
      className: "flex h-6 w-[34px] flex-col rounded border border-grey-200 p-1 max-md:ml-0",
      children: icon.imageSrc && /* @__PURE__ */ jsx11(
        Image2,
        {
          loading: "lazy",
          src: icon.imageSrc,
          alt: icon.imageAlt,
          className: "!relative box-border aspect-auto h-4 min-h-3 w-auto shrink-0 overflow-hidden",
          fill: true,
          objectFit: "contain",
          objectPosition: "relative"
        }
      )
    },
    index
  )) });
};
var PaymentIcons_default = PaymentIcons;

// src/components/Footer/ScrollToTopButton/index.tsx
import { ChevronUp } from "lucide-react";
import { useCallback as useCallback2, useEffect as useEffect6, useState as useState3 } from "react";

// src/components/ui/button.tsx
import { Slot } from "@radix-ui/react-slot";
import { cva as cva2 } from "class-variance-authority";
import * as React5 from "react";
import { Fragment as Fragment3, jsx as jsx12, jsxs as jsxs6 } from "react/jsx-runtime";
var buttonVariants = cva2(
  "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-grey-300",
  {
    variants: {
      variant: {
        primary: "bg-blue-600 text-white hover:bg-blue-700 focus-visible:shadow-[0px_0px_0px_4px_rgb(215,232,255,1)] disabled:bg-grey-50",
        secondary: "border border-grey-300 bg-white text-grey-600 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] hover:bg-grey-50 hover:text-grey-700 focus-visible:shadow-[0px_0px_0px_4px_rgb(244,244,245,1)] disabled:border-grey-200 disabled:bg-white",
        textGrey: "text-grey-600 disabled:bg-grey-50",
        link: "cursor-pointer text-blue-700 underline"
      },
      size: {
        sm: "h-7 gap-1 px-2 py-1 text-xs [&:has(~svg)]:pr-8 [&>svg]:right-3.5 [&>svg]:top-[0.45rem] [&>svg]:size-3.5",
        md: "h-10 gap-1 px-4 py-2 text-base [&:has(~svg)]:pr-11 [&>svg]:top-[0.6rem] [&>svg]:size-4",
        lg: "h-12 gap-1.5 px-6 py-2 text-base [&:has(~svg)]:pr-12 [&>svg]:top-[0.9rem] [&>svg]:size-5",
        xl: "h-14 gap-1.5 px-10 py-2 text-base [&:has(~svg)]:pr-12 [&>svg]:top-[1.1rem] [&>svg]:size-5"
      },
      radius: {
        round: "rounded",
        full: "rounded-full"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      radius: "round"
    }
  }
);
var Button = React5.forwardRef(
  ({
    className,
    variant = "primary",
    size,
    radius,
    loading,
    asChild = false,
    iconRight,
    ...props
  }, ref) => {
    const Comp = asChild ? Slot : "button";
    const IconRight = iconRight;
    let loadingClass = "";
    if (loading) {
      loadingClass = "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ";
      switch (variant) {
        case "primary":
          loadingClass += "bg-blue-50 text-blue-700 pointer-events-none";
          break;
        case "secondary":
          loadingClass += "pointer-events-none";
          break;
        default:
          loadingClass += "";
      }
    }
    return /* @__PURE__ */ jsx12(
      Comp,
      {
        className: cn(
          buttonVariants({
            variant,
            size,
            radius,
            className
          }),
          loadingClass,
          iconRight && !loading && "gap-2"
        ),
        ref,
        ...props,
        children: loading ? /* @__PURE__ */ jsxs6("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsx12(
            "svg",
            {
              xmlns: "http://www.w3.org/2000/svg",
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              stroke: "currentColor",
              className: "animate-spin",
              children: /* @__PURE__ */ jsx12(
                "path",
                {
                  d: "M7.00008 1.16699V3.50033M7.00008 10.5003V12.8337M2.87591 2.87616L4.52674 4.52699M9.47341 9.47366L11.1242 11.1245M1.16675 7.00033H3.50008M10.5001 7.00033H12.8334M2.87591 11.1245L4.52674 9.47366M9.47341 4.52699L11.1242 2.87616",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              )
            }
          ),
          /* @__PURE__ */ jsx12("span", { className: "text-current", children: "Loading" })
        ] }) : /* @__PURE__ */ jsxs6(Fragment3, { children: [
          props.children,
          IconRight && !loading && /* @__PURE__ */ jsx12(
            IconRight,
            {
              color: "rgb(71, 84, 103)",
              className: "size-4"
            }
          )
        ] })
      }
    );
  }
);
Button.displayName = "Button";

// src/components/Footer/ScrollToTopButton/index.tsx
import { jsx as jsx13, jsxs as jsxs7 } from "react/jsx-runtime";
var ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState3(false);
  const handleScroll = useCallback2(() => {
    if (window.scrollY >= 200) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, []);
  const scrollToTop = useCallback2(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  useEffect6(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    // for mobile screen only
    /* @__PURE__ */ jsx13(
      "div",
      {
        className: `bg-white px-4 pb-6 pt-12 transition-opacity duration-300 md:hidden ${isVisible ? "opacity-100" : "pointer-events-none opacity-0"}`,
        "aria-label": "scroll-to-top-container",
        children: /* @__PURE__ */ jsxs7(
          Button,
          {
            radius: "full",
            size: "md",
            onClick: scrollToTop,
            "aria-label": "scroll-to-top-btn",
            variant: "secondary",
            className: `w-full border-none bg-grey-50`,
            children: [
              /* @__PURE__ */ jsx13(ChevronUp, { strokeWidth: 2.25, size: "14px" }),
              "Back to top"
            ]
          }
        )
      }
    )
  );
};
var ScrollToTopButton_default = ScrollToTopButton;

// src/components/Footer/SocialMediaLinks/index.tsx
import Image3 from "next/image";
import Link2 from "next/link";
import { jsx as jsx14, jsxs as jsxs8 } from "react/jsx-runtime";
var SocialMediaLinks = ({
  socialMedias,
  className,
  width = 24,
  height = 24,
  isNameVisible = false
}) => {
  return /* @__PURE__ */ jsx14("div", { className: "flex gap-3", children: socialMedias?.map((socialMedia, index) => /* @__PURE__ */ jsx14(
    Link2,
    {
      href: socialMedia?.mediaUrl || "#",
      target: "_blank",
      rel: "noopener noreferrer",
      children: /* @__PURE__ */ jsxs8("div", { className: "flex flex-col items-center justify-center gap-y-1", children: [
        /* @__PURE__ */ jsx14(
          "div",
          {
            className: cn(
              "flex size-12 items-center justify-center rounded-full border border-grey-100",
              className || ""
            ),
            children: socialMedia?.imageSrc && /* @__PURE__ */ jsx14(
              Image3,
              {
                width,
                height,
                alt: socialMedia?.mediaName,
                src: socialMedia?.imageSrc
              }
            )
          }
        ),
        isNameVisible && /* @__PURE__ */ jsx14("p", { className: "w-max text-xs capitalize text-grey-500", children: socialMedia?.mediaName })
      ] })
    },
    `${socialMedia?.mediaName}_${index}`
  )) });
};
var SocialMediaLinks_default = SocialMediaLinks;

// src/components/Footer/FooterMain.tsx
import { Fragment as Fragment4, jsx as jsx15, jsxs as jsxs9 } from "react/jsx-runtime";
var FooterMain = ({
  logoUrl,
  socialMedias,
  certificates,
  paymentIcons,
  linksData,
  email,
  hours,
  phone
}) => {
  return /* @__PURE__ */ jsxs9(Fragment4, { children: [
    /* @__PURE__ */ jsx15(ScrollToTopButton_default, {}),
    /* @__PURE__ */ jsx15(
      "footer",
      {
        className: "w-full pb-6 pt-12 md:pb-12 md:pt-[120px] bg-white",
        "aria-label": "Footer",
        children: /* @__PURE__ */ jsxs9("div", { className: "mx-auto flex w-full max-w-screen-2xl flex-col gap-12 px-4 md:px-10", children: [
          /* @__PURE__ */ jsxs9("div", { className: "flex flex-col justify-between gap-8 md:flex-row", children: [
            /* @__PURE__ */ jsxs9("div", { className: "flex flex-col gap-5", children: [
              logoUrl && /* @__PURE__ */ jsx15(
                Image4,
                {
                  loading: "lazy",
                  src: logoUrl || "",
                  alt: "Company logo",
                  className: "box-border aspect-[3.58] h-12 min-h-5 w-full min-w-5 shrink-0 overflow-hidden object-contain object-left",
                  width: 205,
                  height: 48
                }
              ),
              (!!phone || !!email || !!hours) && /* @__PURE__ */ jsxs9("div", { className: "flex flex-col gap-1", children: [
                (!!hours || !!phone) && /* @__PURE__ */ jsxs9("p", { className: "flex h-auto flex-row items-center gap-2 text-base font-normal leading-7 text-grey-old-900", children: [
                  !!phone && "Call us: ",
                  !!hours && /* @__PURE__ */ jsx15("span", { className: "text-base text-alphaDark-60", children: hours })
                ] }),
                !!phone && /* @__PURE__ */ jsxs9("p", { className: "flex flex-row items-center gap-2 leading-7", children: [
                  /* @__PURE__ */ jsx15(Phone, { size: 20 }),
                  " ",
                  /* @__PURE__ */ jsx15("span", { className: "text-base text-grey-old-900", children: phone })
                ] }),
                !!email && /* @__PURE__ */ jsxs9(Fragment4, { children: [
                  /* @__PURE__ */ jsxs9("p", { className: "flex h-auto flex-row items-center gap-2 text-base font-normal leading-7 text-grey-old-900", children: [
                    "Contact us:",
                    " "
                  ] }),
                  /* @__PURE__ */ jsxs9(
                    Link3,
                    {
                      href: `mailto:${email}`,
                      className: "flex flex-row items-center gap-2 leading-7",
                      children: [
                        /* @__PURE__ */ jsx15(Mail, { size: 20 }),
                        " ",
                        /* @__PURE__ */ jsx15("span", { className: "text-base text-grey-old-900", children: "Customer Services" })
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            !!socialMedias?.length && /* @__PURE__ */ jsx15("div", { className: "content-end items-baseline", children: /* @__PURE__ */ jsx15(SocialMediaLinks_default, { socialMedias }) })
          ] }),
          /* @__PURE__ */ jsx15("hr", { className: "hidden h-px bg-grey-200 sm:flex" }),
          !!linksData?.length && /* @__PURE__ */ jsx15(Links_default, { linksData }),
          /* @__PURE__ */ jsx15("hr", { className: "hidden h-px bg-grey-200 sm:flex" }),
          (!!certificates?.length || !!paymentIcons?.length) && /* @__PURE__ */ jsxs9("div", { className: "flex max-h-none flex-col justify-between gap-8 md:flex-row lg:max-h-6", children: [
            /* @__PURE__ */ jsx15(Certificate_default, { certificates }),
            /* @__PURE__ */ jsx15(PaymentIcons_default, { paymentIcons })
          ] })
        ] })
      }
    )
  ] });
};
var FooterMain_default = FooterMain;

// src/components/Footer/Footer.tsx
import { jsx as jsx16, jsxs as jsxs10 } from "react/jsx-runtime";
var Footer = ({
  logoUrl,
  socialMedias,
  certificates,
  paymentIcons,
  linksData,
  email,
  hours,
  phone
}) => {
  return /* @__PURE__ */ jsxs10("main", { children: [
    process.env.NEXT_PUBLIC_NODE_ENV === "stage" && /* @__PURE__ */ jsx16(MarkerComponent_default, {}),
    /* @__PURE__ */ jsx16(AuthProvider, { children: /* @__PURE__ */ jsx16(RedirectRoute_default, { children: /* @__PURE__ */ jsx16(ClientRootLayout, { children: /* @__PURE__ */ jsx16(
      FooterMain_default,
      {
        logoUrl,
        socialMedias,
        certificates,
        paymentIcons,
        linksData,
        phone,
        hours,
        email
      }
    ) }) }) }),
    /* @__PURE__ */ jsx16(Toaster, {})
  ] });
};
var Footer_default = Footer;

// src/components/Footer/FooterConfig.ts
var FooterConfig = {
  name: "Footer",
  image: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F34d037363934402f93d0e69598a217b8",
  inputs: [
    {
      name: "logoUrl",
      friendlyName: "Logo",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true
    },
    {
      name: "email",
      friendlyName: "Email",
      type: "string",
      defaultValue: "customerservices@simpleonlinedoctor.com.au"
    },
    {
      name: "phone",
      friendlyName: "Phone",
      type: "string",
      defaultValue: "(02) 1234 5678"
    },
    {
      name: "hours",
      friendlyName: "Hours",
      type: "string",
      defaultValue: "Sat-Sun: 10am-2pm"
    },
    {
      name: "socialMedias",
      friendlyName: "Social media icons for footer",
      type: "list",
      subFields: [
        {
          name: "imageSrc",
          friendlyName: "Image",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true
        },
        {
          name: "mediaName",
          friendlyName: "Name",
          type: "text",
          defaultValue: "LinkedIn",
          required: true
        },
        {
          name: "mediaUrl",
          friendlyName: "Url link for redirection",
          type: "text",
          defaultValue: "Answer to be provided here.",
          required: true
        }
      ]
    },
    {
      name: "certificates",
      friendlyName: "List of certificates",
      type: "list",
      subFields: [
        {
          name: "imageSrc",
          friendlyName: "Upload Image",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true
        },
        {
          name: "imageAlt",
          friendlyName: "Alternate text for image",
          type: "text",
          defaultValue: "Answer to be provided here.",
          required: true
        }
      ]
    },
    {
      name: "paymentIcons",
      friendlyName: "List of payment icons",
      type: "list",
      subFields: [
        {
          name: "imageSrc",
          friendlyName: "Upload Image",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true
        },
        {
          name: "imageAlt",
          friendlyName: "Alternate text for image",
          type: "text",
          defaultValue: "Answer to be provided here.",
          required: true
        }
      ]
    },
    {
      name: "linksData",
      type: "list",
      max: 4,
      defaultValue: [
        { headline: "Popular" },
        { headline: "Simple" },
        { headline: "Support" },
        { headline: "More" }
      ],
      subFields: [
        {
          name: "headline",
          type: "string",
          friendlyName: "Title for list data",
          defaultValue: "Section Name"
        },
        {
          name: "links",
          friendlyName: "Add links in the Section list data",
          type: "list",
          subFields: [
            {
              name: "url",
              type: "string",
              defaultValue: "https://example.com",
              friendlyName: "Redirection Url"
            },
            {
              name: "title",
              type: "string",
              friendlyName: "Name to show in the footer",
              defaultValue: "Example Link"
            }
          ]
        }
      ],
      onChange: (options) => {
        if (options.get("linksData").length > 4) {
          options.set("linksData", options.get("linksData").slice(0, 4));
          alert("You can add a maximum of 4 items to this list.");
        }
      }
    }
  ]
};

// src/components/Header/HeaderMain.tsx
import { Menu, X as X2 } from "lucide-react";
import Image12 from "next/image";
import { useMemo as useMemo2, useState as useState7 } from "react";

// src/components/Header/BottomHeader.tsx
import { useEffect as useEffect7, useRef } from "react";

// src/components/Header/AdviceSupport.tsx
import { ChevronRight } from "lucide-react";
import Image5 from "next/image";
import Link4 from "next/link";
import { jsx as jsx17, jsxs as jsxs11 } from "react/jsx-runtime";
var ContentSection = ({
  textForAdviceSupportSection,
  textForAdviceSupportUrl
}) => {
  return /* @__PURE__ */ jsxs11("section", { className: "flex flex-row gap-5 py-4 max-md:ml-0 max-md:w-full sm:gap-0 lg:flex-col", children: [
    /* @__PURE__ */ jsxs11("div", { className: "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col", children: [
      /* @__PURE__ */ jsx17("div", { className: "flex lg:hidden", children: /* @__PURE__ */ jsx17(
        Image5,
        {
          width: 40,
          height: 40,
          className: "rounded-md",
          src: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F6c019ee1fdb14c1fb4bb59c0a78af768",
          alt: "image"
        }
      ) }),
      /* @__PURE__ */ jsx17(
        Link4,
        {
          href: textForAdviceSupportUrl || "",
          className: "relative box-border h-auto shrink-0 font-medium text-grey-old-900",
          children: textForAdviceSupportSection
        }
      )
    ] }),
    /* @__PURE__ */ jsx17("div", { className: "flex lg:hidden", children: /* @__PURE__ */ jsx17(ChevronRight, { className: "text-blue-600" }) })
  ] });
};
var AdviceSupport_default = ContentSection;

// src/components/Header/Categories.tsx
import { ChevronRight as ChevronRight2 } from "lucide-react";
import Image6 from "next/image";
import Link5 from "next/link";
import { jsx as jsx18, jsxs as jsxs12 } from "react/jsx-runtime";
var Categories = ({
  selectedCategory,
  setSelectedCategory,
  isSidebarOpen,
  categories
}) => {
  return /* @__PURE__ */ jsx18("nav", { className: "flex flex-col max-lg:ml-0 max-md:w-full", children: /* @__PURE__ */ jsx18("div", { className: "relative box-border flex shrink-0 flex-col", children: /* @__PURE__ */ jsx18("ul", { className: "flex gap-0 max-lg:flex-col sm:gap-5", children: categories && categories.length > 0 && categories.map((item, index) => /* @__PURE__ */ jsxs12(
    "li",
    {
      className: "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
      children: [
        /* @__PURE__ */ jsxs12("div", { className: "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col", children: [
          /* @__PURE__ */ jsx18("div", { className: "flex lg:hidden", children: /* @__PURE__ */ jsx18(
            Image6,
            {
              width: 40,
              height: 40,
              className: "rounded-md",
              src: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F6c019ee1fdb14c1fb4bb59c0a78af768",
              alt: ""
            }
          ) }),
          isSidebarOpen ? /* @__PURE__ */ jsx18(
            Link5,
            {
              href: "#",
              className: `relative flex cursor-pointer flex-col p-4 pl-0 lg:hidden lg:pl-5 ${selectedCategory === item?.name ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600" : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"} max-md:ml-0 max-md:w-full`,
              onClick: () => setSelectedCategory(item?.name),
              children: /* @__PURE__ */ jsx18("div", { className: "relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900", children: item?.name })
            }
          ) : /* @__PURE__ */ jsx18(
            Link5,
            {
              href: `${item?.slug}`,
              className: cn(
                "relative hidden cursor-pointer flex-col pr-4 pt-4 pl-4 max-md:ml-0 max-md:w-full lg:flex h-0 lg:h-14",
                selectedCategory === item?.name ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600" : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"
              ),
              onMouseOver: () => setSelectedCategory(item?.name),
              children: /* @__PURE__ */ jsx18("div", { className: "relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900", children: item?.name })
            }
          )
        ] }),
        /* @__PURE__ */ jsx18("div", { className: "flex lg:hidden", children: /* @__PURE__ */ jsx18(ChevronRight2, { className: "text-blue-600" }) })
      ]
    },
    index
  )) }) }) });
};
var Categories_default = Categories;

// src/components/Header/CategoryPage.tsx
import { ChevronLeft, ChevronRight as ChevronRight3 } from "lucide-react";
import Image7 from "next/image";
import Link6 from "next/link";
import { useState as useState4 } from "react";
import { Fragment as Fragment5, jsx as jsx19, jsxs as jsxs13 } from "react/jsx-runtime";
var CategoryPage = ({
  selectedCategory,
  setSelectedCategory
}) => {
  const [selectedSubCategory, setSelectedSubCategory] = useState4(false);
  const categoriesData = {
    "Women's": [
      "All women\u2019s health",
      "Contraceptive pill",
      "Cystitis",
      "Period delay",
      "Thrush"
    ],
    "Men's": [
      "All men\u2019s health",
      "Erectile dysfunction",
      "Hair loss",
      "Premature ejaculation"
    ],
    "Weight Loss": ["All weight loss"],
    "Sexual Health": [
      "All sexual health",
      "Chlamydia treatment",
      "Contraceptive pill",
      "Erectile dysfunction"
    ],
    Skin: ["Skincare", "Acne", "Eczema/dry skin", "Psoriasis", "Rosacea"],
    Hair: ["Men\u2019s hair loss", "Women\u2019s hair loss"],
    General: ["Vitamins", "First aid", "Sleep aids"]
  };
  const Treatments = [
    "Treatment 1",
    "Treatment 2",
    "Treatment 3",
    "Treatment 4"
  ];
  const Medicines = [
    "Medicines 1",
    "Medicines 2",
    "Medicines 3",
    "Medicines 4"
  ];
  const subcategories = categoriesData[selectedCategory] || [];
  return /* @__PURE__ */ jsxs13("div", { children: [
    /* @__PURE__ */ jsx19("div", { className: "border-t bg-gray-200" }),
    /* @__PURE__ */ jsx19("div", { className: "z-10 rounded-b-xl bg-white ", children: /* @__PURE__ */ jsx19("div", { className: "container p-0 lg:px-5 lg:py-8", children: /* @__PURE__ */ jsxs13("div", { className: "block gap-8 sm:grid-cols-2 lg:grid lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxs13("div", { className: "hidden lg:block", children: [
        /* @__PURE__ */ jsxs13("h2", { className: "mb-4 text-lg font-semibold text-gray-800 sm:text-xl", children: [
          selectedCategory || "Category",
          " Health"
        ] }),
        /* @__PURE__ */ jsx19("ul", { className: "space-y-2 text-grey-700", children: subcategories.length > 0 ? subcategories.map((item, index) => /* @__PURE__ */ jsx19("li", { className: "hover:text-blue-600", children: item }, index)) : /* @__PURE__ */ jsx19("li", { className: "text-grey-500", children: "Please select a category." }) })
      ] }),
      /* @__PURE__ */ jsxs13("div", { className: "hidden lg:block", children: [
        /* @__PURE__ */ jsx19("h2", { className: "mb-4 text-lg font-semibold text-gray-800", children: "Popular Treatments" }),
        /* @__PURE__ */ jsx19("ul", { className: "space-y-2", children: Treatments.map((treatment, index) => /* @__PURE__ */ jsxs13(
          "li",
          {
            className: "flex items-center gap-2 text-grey-700",
            children: [
              /* @__PURE__ */ jsx19("span", { children: treatment }),
              /* @__PURE__ */ jsxs13(
                "span",
                {
                  className: `flex items-center ${index === 2 ? "text-grey-500" : index === 3 ? "text-red-500" : "text-green-500"}`,
                  children: [
                    /* @__PURE__ */ jsx19(
                      "span",
                      {
                        className: `mr-2 size-2 rounded-full ${index === 2 ? "bg-gray-500" : index === 3 ? "bg-red-500" : "bg-green-500"}`
                      }
                    ),
                    index === 2 ? "Back soon" : index === 3 ? "Running low" : "Available"
                  ]
                }
              )
            ]
          },
          index
        )) })
      ] }),
      /* @__PURE__ */ jsx19("div", { className: "hidden justify-center sm:justify-end lg:flex", children: /* @__PURE__ */ jsxs13("div", { className: "max-w-xs overflow-hidden rounded-lg bg-white shadow-md", children: [
        /* @__PURE__ */ jsx19(
          Image7,
          {
            src: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb815ac80464846eebb1a92a6eabe86d6",
            alt: "Probiotics",
            className: "h-44 w-60 object-cover",
            width: 180,
            height: 240
          }
        ),
        /* @__PURE__ */ jsxs13("div", { className: "bg-orange-50 p-4", children: [
          /* @__PURE__ */ jsx19("h3", { className: "mb-2 text-lg font-semibold text-gray-800", children: "What are probiotics?" }),
          /* @__PURE__ */ jsxs13("p", { className: "text-sm text-grey-600", children: [
            "6 min read",
            " ",
            /* @__PURE__ */ jsx19("span", { className: "ml-1 text-blue-500 hover:underline", children: "\u2197" })
          ] })
        ] })
      ] }) }),
      selectedSubCategory ? /* @__PURE__ */ jsx19("div", { className: "relative box-border flex shrink-0 flex-col lg:hidden", children: /* @__PURE__ */ jsxs13("ul", { className: "flex gap-0 max-lg:flex-col lg:gap-5", children: [
        /* @__PURE__ */ jsx19("div", { className: "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0", children: /* @__PURE__ */ jsxs13("div", { className: "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col", children: [
          /* @__PURE__ */ jsx19(ChevronLeft, { className: "text-blue-600" }),
          /* @__PURE__ */ jsx19(
            Link6,
            {
              href: "#",
              className: `relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`,
              children: /* @__PURE__ */ jsx19(
                "div",
                {
                  className: "relative box-border h-auto shrink-0 text-base font-medium text-blue-600",
                  onClick: () => setSelectedSubCategory(false),
                  children: "Back"
                }
              )
            }
          )
        ] }) }),
        Medicines.map((item, index) => /* @__PURE__ */ jsx19(Fragment5, { children: index == 0 ? /* @__PURE__ */ jsx19("div", { className: "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0", children: /* @__PURE__ */ jsx19("div", { className: "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col", children: /* @__PURE__ */ jsx19(
          Link6,
          {
            href: "#",
            className: `relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`,
            children: /* @__PURE__ */ jsx19("div", { className: "relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900", children: item })
          }
        ) }) }) : /* @__PURE__ */ jsx19(
          "li",
          {
            className: "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
            children: /* @__PURE__ */ jsx19("div", { className: "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col", children: /* @__PURE__ */ jsx19(
              Link6,
              {
                href: "#",
                className: `relative flex cursor-pointer flex-col p-4 pl-0 lg:pl-5 ${selectedCategory === item ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600" : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"} max-md:ml-0 max-md:w-full`,
                children: /* @__PURE__ */ jsx19("div", { className: "relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900", children: item })
              }
            ) })
          },
          index
        ) }))
      ] }) }) : /* @__PURE__ */ jsx19("div", { className: "relative box-border flex shrink-0 flex-col lg:hidden", children: /* @__PURE__ */ jsxs13("ul", { className: "flex gap-0 max-lg:flex-col lg:gap-5", children: [
        /* @__PURE__ */ jsx19("div", { className: "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0", children: /* @__PURE__ */ jsxs13(
          "div",
          {
            className: "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col",
            onClick: () => setSelectedCategory(""),
            children: [
              /* @__PURE__ */ jsx19(ChevronLeft, { className: "text-blue-600" }),
              /* @__PURE__ */ jsx19(
                Link6,
                {
                  href: "#",
                  className: `relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`,
                  children: /* @__PURE__ */ jsx19("div", { className: "relative box-border h-auto shrink-0 text-base font-medium text-blue-600", children: "Back" })
                }
              )
            ]
          }
        ) }),
        subcategories.map((item, index) => /* @__PURE__ */ jsx19(Fragment5, { children: index == 0 ? /* @__PURE__ */ jsx19("div", { className: "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0", children: /* @__PURE__ */ jsx19("div", { className: "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col", children: /* @__PURE__ */ jsx19(
          Link6,
          {
            href: "#",
            className: `relative flex cursor-pointer flex-col p-4 pl-0 max-md:ml-0 max-md:w-full lg:pl-5`,
            children: /* @__PURE__ */ jsx19("div", { className: "relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900", children: item })
          }
        ) }) }) : /* @__PURE__ */ jsxs13(
          "li",
          {
            onClick: () => {
              setSelectedSubCategory(true);
            },
            className: "flex flex-row items-center gap-0 border-b-2 border-b-gray-100 py-0 max-md:ml-0 max-md:w-full sm:gap-5 lg:flex-col lg:border-0",
            children: [
              /* @__PURE__ */ jsx19("div", { className: "flex flex-row items-center gap-5 max-lg:w-full max-md:ml-0 lg:flex-col", children: /* @__PURE__ */ jsx19(
                Link6,
                {
                  href: "#",
                  className: `relative flex cursor-pointer flex-col p-4 pl-0 lg:pl-5 ${selectedCategory === item ? "before:absolute before:bottom-0 sm:text-blue-600 sm:before:inset-x-4 sm:before:h-1 sm:before:bg-blue-600" : "hover:before:absolute hover:before:inset-x-4 hover:before:bottom-0 hover:before:h-1 hover:before:transition-all hover:before:duration-300 lg:hover:text-blue-600 lg:hover:before:bg-blue-600"} max-md:ml-0 max-md:w-full`,
                  children: /* @__PURE__ */ jsx19("div", { className: "relative box-border h-auto shrink-0 text-base font-medium text-grey-old-900", children: item })
                }
              ) }),
              /* @__PURE__ */ jsx19("div", { className: "flex lg:hidden", children: /* @__PURE__ */ jsx19(ChevronRight3, { className: "text-blue-600" }) })
            ]
          },
          index
        ) }))
      ] }) })
    ] }) }) })
  ] });
};
var CategoryPage_default = CategoryPage;

// src/components/Header/BottomHeader.tsx
import { jsx as jsx20, jsxs as jsxs14 } from "react/jsx-runtime";
var MainContent = ({
  selectedCategory,
  setSelectedCategory,
  isSidebarOpen,
  categories,
  textForAdviceSupportSection,
  textForAdviceSupportUrl
}) => {
  const containerRef = useRef(null);
  useEffect7(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setSelectedCategory("");
      }
    };
    document.addEventListener("mousemove", handleClickOutside);
    return () => {
      document.removeEventListener("mousemove", handleClickOutside);
    };
  }, [setSelectedCategory]);
  return /* @__PURE__ */ jsxs14("div", { ref: containerRef, className: "relative", children: [
    /* @__PURE__ */ jsx20(
      "main",
      {
        className: cn(
          "relative mb-48 flex-col lg:mb-0",
          !isEmpty(selectedCategory) ? "" : "flex",
          !isEmpty(selectedCategory) && isSidebarOpen ? "hidden" : ""
        ),
        children: /* @__PURE__ */ jsx20("div", { className: "container relative box-border flex shrink-0 flex-col", children: /* @__PURE__ */ jsxs14("div", { className: "flex justify-between gap-0 max-lg:flex-col lg:gap-5", children: [
          /* @__PURE__ */ jsx20(
            Categories_default,
            {
              selectedCategory,
              setSelectedCategory,
              isSidebarOpen,
              categories
            }
          ),
          /* @__PURE__ */ jsx20(
            AdviceSupport_default,
            {
              textForAdviceSupportSection,
              textForAdviceSupportUrl
            }
          )
        ] }) })
      }
    ),
    isEmpty(selectedCategory) ? /* @__PURE__ */ jsx20("div", { className: "hidden h-1 bg-blue-600 lg:block" }) : /* @__PURE__ */ jsx20("div", { className: " h-1 bg-transparent lg:block" }),
    !isEmpty(selectedCategory) && /* @__PURE__ */ jsx20("div", { className: "absolute top-0 z-50 hidden w-full md:top-14 lg:block", children: /* @__PURE__ */ jsx20(
      CategoryPage_default,
      {
        selectedCategory,
        setSelectedCategory
      }
    ) }),
    !isEmpty(selectedCategory) && /* @__PURE__ */ jsx20("div", { className: "relative top-0 z-50 w-full lg:top-14 lg:hidden", children: /* @__PURE__ */ jsx20(
      CategoryPage_default,
      {
        selectedCategory,
        setSelectedCategory
      }
    ) })
  ] });
};
var BottomHeader_default = MainContent;

// src/components/Header/logo.tsx
import Image8 from "next/image";
import Link7 from "next/link";
import { jsx as jsx21 } from "react/jsx-runtime";
var Logo = ({
  src,
  height,
  width,
  mobileLogoUrl,
  isSidebarOpen
}) => {
  return /* @__PURE__ */ jsx21("div", { className: "block flex-col max-md:ml-0 lg:flex", children: /* @__PURE__ */ jsx21(Link7, { href: "/", children: src && /* @__PURE__ */ jsx21(
    Image8,
    {
      loading: "lazy",
      src: isSidebarOpen ? mobileLogoUrl : src || "",
      alt: "Company Logo",
      className: "mb-auto box-border shrink-0 overflow-hidden",
      height,
      width
    }
  ) }) });
};
var logo_default = Logo;

// src/components/Header/NavItems.tsx
import { LogOut, User } from "lucide-react";
import Image10 from "next/image";
import Link8 from "next/link";
import { useCallback as useCallback3, useEffect as useEffect9, useState as useState5 } from "react";

// src/components/ui/dropdown-menu.tsx
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight as ChevronRight4, Circle } from "lucide-react";
import * as React7 from "react";
import { jsx as jsx22, jsxs as jsxs15 } from "react/jsx-runtime";
var DropdownMenu = DropdownMenuPrimitive.Root;
var DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
var DropdownMenuSubTrigger = React7.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ jsxs15(
  DropdownMenuPrimitive.SubTrigger,
  {
    ref,
    className: cn(
      "flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx22(ChevronRight4, { className: "ml-auto" })
    ]
  }
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;
var DropdownMenuSubContent = React7.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx22(
  DropdownMenuPrimitive.SubContent,
  {
    ref,
    className: cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    ),
    ...props
  }
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;
var DropdownMenuContent = React7.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsx22(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ jsx22(
  DropdownMenuPrimitive.Content,
  {
    ref,
    sideOffset,
    className: cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className
    ),
    ...props
  }
) }));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;
var DropdownMenuItem = React7.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsx22(
  DropdownMenuPrimitive.Item,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
      inset && "pl-8",
      className
    ),
    ...props
  }
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;
var DropdownMenuCheckboxItem = React7.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ jsxs15(
  DropdownMenuPrimitive.CheckboxItem,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    checked,
    ...props,
    children: [
      /* @__PURE__ */ jsx22("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx22(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx22(Check, { className: "h-4 w-4" }) }) }),
      children
    ]
  }
));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;
var DropdownMenuRadioItem = React7.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs15(
  DropdownMenuPrimitive.RadioItem,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ jsx22("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ jsx22(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx22(Circle, { className: "h-2 w-2 fill-current" }) }) }),
      children
    ]
  }
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;
var DropdownMenuLabel = React7.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsx22(
  DropdownMenuPrimitive.Label,
  {
    ref,
    className: cn(
      "px-2 py-1.5 text-sm font-semibold",
      inset && "pl-8",
      className
    ),
    ...props
  }
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;
var DropdownMenuSeparator = React7.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx22(
  DropdownMenuPrimitive.Separator,
  {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props
  }
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;
var DropdownMenuShortcut = ({
  className,
  ...props
}) => {
  return /* @__PURE__ */ jsx22(
    "span",
    {
      className: cn("ml-auto text-xs tracking-widest opacity-60", className),
      ...props
    }
  );
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var DropdownMenuComponent = ({
  title,
  children,
  width
}) => {
  return /* @__PURE__ */ jsxs15(DropdownMenu, { children: [
    /* @__PURE__ */ jsx22(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx22("span", { className: "flex cursor-pointer", children: title }) }),
    /* @__PURE__ */ jsx22(DropdownMenuContent, { className: `${width}`, children })
  ] });
};

// src/components/Header/Basket.tsx
import { ShoppingCart as ShoppingCart2 } from "lucide-react";
import { useRouter as useRouter4 } from "next/navigation";
import { useEffect as useEffect8 } from "react";

// src/components/Header/BasketListing.tsx
import { ShoppingCart } from "lucide-react";
import Image9 from "next/image";
import { useRouter as useRouter3 } from "next/navigation";
import { jsx as jsx23, jsxs as jsxs16 } from "react/jsx-runtime";
var BasketListing = ({
  basketData,
  isSidebarOpen,
  viewBasketRoute
}) => {
  const router = useRouter3();
  const handleOnBasketClick = () => {
    router.push(viewBasketRoute ?? "/basket");
  };
  return /* @__PURE__ */ jsx23("div", { className: "relative box-border h-auto shrink-0", children: /* @__PURE__ */ jsx23(
    DropdownMenuComponent,
    {
      title: /* @__PURE__ */ jsxs16(
        "span",
        {
          className: `flex cursor-pointer flex-col items-center p-2 lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-old-900" : ""}`,
          children: [
            /* @__PURE__ */ jsx23(ShoppingCart, { className: "mr-2" }),
            /* @__PURE__ */ jsx23(
              "p",
              {
                className: `${isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden"}`,
                children: "Basket"
              }
            )
          ]
        }
      ),
      width: "w-auto",
      children: /* @__PURE__ */ jsxs16("div", { className: "w-80 rounded-lg p-4", children: [
        /* @__PURE__ */ jsxs16("h2", { className: "mb-4 text-lg font-semibold", children: [
          "Items (",
          basketData?.checkoutItems?.length,
          ")"
        ] }),
        /* @__PURE__ */ jsx23("div", { className: "space-y-4", children: basketData?.checkoutItems?.map((checkoutItem) => /* @__PURE__ */ jsxs16(
          "div",
          {
            className: "flex items-center space-x-4 rounded-lg border p-2",
            children: [
              /* @__PURE__ */ jsx23("div", { className: "flex size-16 items-center justify-center rounded-lg", children: /* @__PURE__ */ jsx23(
                Image9,
                {
                  src: checkoutItem?.variant?.product?.media?.[0]?.url,
                  alt: checkoutItem?.variant?.product?.media?.[0]?.alt ?? checkoutItem?.variant?.product?.name,
                  className: "size-full object-contain",
                  width: 80,
                  height: 80
                }
              ) }),
              /* @__PURE__ */ jsxs16("div", { className: "flex-1", children: [
                /* @__PURE__ */ jsx23("h3", { className: "text-sm font-medium", children: checkoutItem?.variant?.product?.name }),
                /* @__PURE__ */ jsxs16("p", { className: "text-xs text-grey-500", children: [
                  checkoutItem?.variant?.qty,
                  " ",
                  checkoutItem?.variant?.qtyMeasurementUnit,
                  " ",
                  isNaN(checkoutItem?.variant?.packSize) ? `(${checkoutItem?.variant?.packSize})` : ""
                ] }),
                /* @__PURE__ */ jsx23("p", { className: "text-sm font-semibold", children: formatCurrency(
                  checkoutItem?.undiscountedTotalPrice?.amount,
                  checkoutItem?.undiscountedTotalPrice?.currency
                ) })
              ] })
            ]
          },
          checkoutItem?.id
        )) }),
        /* @__PURE__ */ jsx23("div", { className: "mt-6", children: /* @__PURE__ */ jsx23(
          Button,
          {
            className: "w-full rounded-full bg-blue-600 py-3 text-white hover:bg-blue-700",
            onClick: handleOnBasketClick,
            children: "View basket"
          }
        ) })
      ] })
    }
  ) });
};
var BasketListing_default = BasketListing;

// saleor/api.ts
import { gql } from "@apollo/client";
import * as Apollo from "@apollo/client";
var defaultOptions = {};
var AutoSuggestDocument = gql`
    query autoSuggest($search: String!) {
  autoSuggest(search: $search) {
    text
  }
}
    `;
function useAutoSuggestQuery(baseOptions) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery(AutoSuggestDocument, options);
}
var CategoriesDocument = gql`
    query categories($first: Int!) {
  categories(first: $first) {
    edges {
      node {
        name
        slug
      }
    }
  }
}
    `;
function useCategoriesQuery(baseOptions) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery(CategoriesDocument, options);
}
var CheckoutsDocument = gql`
    query checkouts($first: Int!) {
  customMe {
    id
    email
    checkouts(first: $first) {
      edges {
        node {
          id
          lines {
            id
            variant {
              id
              qty
              qtyMeasurementUnit
              strength
              strengthMeasurementUnit
              packSize
              product {
                name
                productType {
                  name
                }
                conditions {
                  name
                }
                media {
                  url
                  alt
                  id
                }
              }
            }
            assessmentSubmissionId
            undiscountedTotalPrice {
              amount
              currency
            }
            purchaseType
            assessmentFormId
          }
          subtotalPrice {
            net {
              amount
              currency
            }
          }
          serviceCharges
          shippingPrice {
            net {
              amount
              currency
            }
          }
          voucherCode
          discount {
            amount
            currency
          }
          totalPrice {
            gross {
              amount
              currency
            }
            tax {
              amount
              currency
            }
          }
          taxLabel
        }
      }
    }
  }
}
    `;
var CustomCheckoutDocument = gql`
    query customCheckout($checkoutId: ID!) {
  customCheckout(id: $checkoutId) {
    id
    lines {
      id
      variant {
        id
        qty
        qtyMeasurementUnit
        strength
        strengthMeasurementUnit
        packSize
        product {
          name
          productType {
            name
          }
          conditions {
            name
          }
          media {
            url
            alt
            id
          }
        }
      }
      assessmentSubmissionId
      undiscountedTotalPrice {
        amount
        currency
      }
      purchaseType
      assessmentFormId
      totalPrice {
        net {
          amount
          currency
        }
      }
    }
    subtotalPrice {
      net {
        amount
        currency
      }
      tax {
        amount
        currency
      }
    }
    serviceCharges
    shippingPrice {
      net {
        amount
        currency
      }
    }
    voucherCode
    discount {
      amount
      currency
    }
    totalPrice {
      gross {
        amount
        currency
      }
      tax {
        amount
        currency
      }
    }
    taxLabel
  }
}
    `;
var ProductSearchDocument = gql`
    query ProductSearch($search: String!, $first: Int!) {
  productSearch(first: $first, search: $search) {
    edges {
      node {
        id
        image
        pricePerDose
        productName
        stockStatus
        conditionName
        categoryName
      }
    }
  }
}
    `;
function useProductSearchQuery(baseOptions) {
  const options = { ...defaultOptions, ...baseOptions };
  return Apollo.useQuery(ProductSearchDocument, options);
}

// src/components/Header/Basket.tsx
import { jsx as jsx24, jsxs as jsxs17 } from "react/jsx-runtime";
var Basket = ({
  setBasketData,
  basketData,
  isSidebarOpen,
  viewBasketRoute
}) => {
  const router = useRouter4();
  useEffect8(() => {
    const getBasketData = async () => {
      try {
        const token = await handleGetCookie("token");
        const basketId = await handleGetCookie("basket_id");
        if (token && token?.value) {
          const { data } = await apollo_client_default.query({
            variables: { first: 10 },
            query: CheckoutsDocument,
            context: {
              headers: {
                Authorization: `Bearer ${token?.value}`
              }
            },
            fetchPolicy: "no-cache"
          });
          setBasketData(getFormattedBasketForLoggedIn(data));
        } else if (basketId) {
          const { data } = await apollo_client_default.query({
            variables: { checkoutId: basketId },
            query: CustomCheckoutDocument,
            fetchPolicy: "no-cache"
          });
          setBasketData(getFormattedBasketForNotLoggedIn(data));
        }
      } catch {
        setBasketData(null);
      }
    };
    getBasketData();
  }, [setBasketData]);
  const handleOnBasketClick = () => {
    router.push(viewBasketRoute ?? "/basket");
  };
  return /* @__PURE__ */ jsxs17("div", { className: "relative box-border h-auto shrink-0", children: [
    (!basketData || !basketData?.checkoutItems?.length) && /* @__PURE__ */ jsxs17(
      "span",
      {
        className: `flex cursor-pointer flex-col items-center p-2 lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-old-900" : ""}`,
        onClick: handleOnBasketClick,
        children: [
          /* @__PURE__ */ jsx24(ShoppingCart2, { className: "mr-2" }),
          /* @__PURE__ */ jsx24(
            "p",
            {
              className: `${isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden"}`,
              children: "Basket"
            }
          )
        ]
      }
    ),
    basketData && basketData?.checkoutItems?.length && /* @__PURE__ */ jsx24(
      BasketListing_default,
      {
        basketData,
        isSidebarOpen,
        viewBasketRoute
      }
    )
  ] });
};
var Basket_default = Basket;

// src/components/Header/NavItems.tsx
import { Fragment as Fragment6, jsx as jsx25, jsxs as jsxs18 } from "react/jsx-runtime";
var NavItem = ({
  isSidebarOpen,
  myAccountMenu,
  loginRoute = "/login",
  viewBasketRoute = "/basket"
}) => {
  const [isNotLoggedIn, setIsNotLoggedIn] = useState5(true);
  const { user, logout } = useAuth();
  const [basketData, setBasketData] = useState5(null);
  useEffect9(() => {
    const checkAuthStatus = async () => {
      const token = await handleGetCookie("token");
      setIsNotLoggedIn(isEmpty(user) || isEmpty(token.value));
    };
    checkAuthStatus();
  }, [user]);
  const handleLogout = useCallback3(() => {
    logout();
  }, [logout]);
  return /* @__PURE__ */ jsxs18("div", { className: "flex max-md:ml-0 max-md:w-full sm:items-center", children: [
    /* @__PURE__ */ jsx25("div", { className: "hidden p-3 lg:flex", children: /* @__PURE__ */ jsx25(
      Image10,
      {
        loading: "lazy",
        src: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F0b4c8c56cea948b58bef07017f16f44f",
        alt: "country flag",
        className: "box-border aspect-square size-6 min-h-5 min-w-5 shrink-0 overflow-hidden object-cover",
        height: 24,
        width: 24
      }
    ) }),
    /* @__PURE__ */ jsx25("div", { className: "relative box-border h-auto shrink-0", children: isNotLoggedIn ? /* @__PURE__ */ jsxs18(
      Link8,
      {
        href: loginRoute,
        className: `flex cursor-pointer flex-col items-center p-2 lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-old-900" : ""}`,
        children: [
          /* @__PURE__ */ jsx25(User, { className: `${isSidebarOpen ? "mr-0" : "mr-2"}` }),
          /* @__PURE__ */ jsxs18(
            "span",
            {
              className: `${isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden"}`,
              children: [
                /* @__PURE__ */ jsx25("p", { className: "hidden lg:block", children: "Log in" }),
                /* @__PURE__ */ jsx25("p", { className: "block lg:hidden", children: "Sign up" })
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsx25(
      DropdownMenuComponent,
      {
        title: /* @__PURE__ */ jsxs18(
          "span",
          {
            className: cn(
              "flex cursor-pointer flex-col items-center gap-1.5 sm:h-12 sm:rounded-full sm:px-4 sm:py-2 sm:hover:bg-grey-100 lg:flex-row",
              isSidebarOpen ? "gap-2 text-white lg:text-grey-old-900" : ""
            ),
            children: [
              /* @__PURE__ */ jsx25(User, {}),
              /* @__PURE__ */ jsx25(
                "p",
                {
                  className: isSidebarOpen ? "text-xs font-medium sm:text-base" : "hidden",
                  children: "My account"
                }
              )
            ]
          }
        ),
        width: "w-56",
        children: /* @__PURE__ */ jsx25("div", { className: "rounded-lg", children: /* @__PURE__ */ jsxs18("ul", { className: "space-y-2 border-0 pl-0", children: [
          myAccountMenu?.map(
            ({
              icon,
              label,
              url,
              showBadge,
              showDivider,
              badgeNumber
            }) => /* @__PURE__ */ jsxs18(Fragment6, { children: [
              /* @__PURE__ */ jsxs18(
                "li",
                {
                  className: "flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-100",
                  children: [
                    /* @__PURE__ */ jsx25("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxs18(Link8, { href: url ?? "", className: "flex space-x-2", children: [
                      /* @__PURE__ */ jsx25(
                        Image10,
                        {
                          src: icon,
                          alt: label,
                          width: 24,
                          height: 24
                        }
                      ),
                      /* @__PURE__ */ jsx25("span", { className: "text-grey-700", children: label })
                    ] }) }),
                    showBadge && /* @__PURE__ */ jsx25("span", { className: "ml-auto flex h-6 items-center rounded-full bg-error-600 px-2 text-xs font-medium text-white", children: badgeNumber })
                  ]
                },
                label
              ),
              showDivider && /* @__PURE__ */ jsx25("hr", { className: "h-px bg-grey-200" })
            ] })
          ),
          /* @__PURE__ */ jsx25(
            "li",
            {
              className: "flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-100",
              onClick: handleLogout,
              children: /* @__PURE__ */ jsxs18("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsx25(LogOut, { className: "text-grey-600" }),
                /* @__PURE__ */ jsx25("span", { className: "text-grey-700", children: "Log out" })
              ] })
            }
          )
        ] }) })
      }
    ) }),
    /* @__PURE__ */ jsx25(
      Basket_default,
      {
        basketData,
        setBasketData,
        isSidebarOpen,
        viewBasketRoute
      }
    )
  ] });
};
var NavItems_default = NavItem;

// src/components/Header/SearchBar.tsx
import { debounce } from "lodash";
import { ArrowLeft, Search } from "lucide-react";
import Image11 from "next/image";
import Link9 from "next/link";
import { useRouter as useRouter5 } from "next/navigation";
import { useCallback as useCallback4, useState as useState6 } from "react";

// src/components/ui/input.tsx
import * as React9 from "react";
import { jsx as jsx26 } from "react/jsx-runtime";
var Input = React9.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ jsx26(
      "input",
      {
        type,
        className: cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";

// src/lib/types.ts
var StockBadgeValue = {
  available: "Available",
  back_soon: "Back soon",
  running_low: "Running low"
};

// src/components/Header/StockBadge/index.tsx
import { useMemo } from "react";
import { Fragment as Fragment7, jsx as jsx27, jsxs as jsxs19 } from "react/jsx-runtime";
var StockBadge = ({ status, className, from }) => {
  const statusColor = useMemo(() => {
    switch (status) {
      case "Available":
        return "text-success-600";
      case "Back soon":
        return "text-grey-400";
      case "Running low":
        return "text-error-600";
      default:
        return "text-success-600";
    }
  }, [status]);
  return /* @__PURE__ */ jsx27(
    "span",
    {
      className: cn(
        "min-h-7 text-ellipsis whitespace-nowrap rounded-md bg-white px-2 py-1 text-xs leading-relaxed shadow",
        statusColor,
        className
      ),
      children: from == "search" ? /* @__PURE__ */ jsxs19(Fragment7, { children: [
        /* @__PURE__ */ jsx27("p", { className: "mr-1.5", children: "\u2022" }),
        /* @__PURE__ */ jsx27("p", { className: "text-sm leading-sm", children: status || "Available" })
      ] }) : status || "Available"
    }
  );
};
var StockBadge_default = StockBadge;

// src/components/Header/SearchBar.tsx
import { Fragment as Fragment8, jsx as jsx28, jsxs as jsxs20 } from "react/jsx-runtime";
var SearchBar = ({
  topSearchTitle,
  topSearches,
  setIsFocused,
  isFocused
}) => {
  const [searchValue, setSearchValue] = useState6("");
  const [debouncedSearchValue, setDebouncedSearchValue] = useState6("");
  const router = useRouter5();
  const debouncedFunction = debounce(
    (value, callback) => {
      callback(value);
    },
    300
  );
  const handleSearchDebounced = useCallback4(
    (value) => {
      if (value.length > 2 || !value?.length) {
        debouncedFunction(value, setDebouncedSearchValue);
      }
    },
    [debouncedFunction]
  );
  const handleInputChange = (event) => {
    const value = event.target.value;
    setSearchValue(value);
    handleSearchDebounced(value);
  };
  const { data: autoSuggestData, loading: autoSuggestLoading } = useAutoSuggestQuery({
    variables: { search: debouncedSearchValue },
    skip: !debouncedSearchValue
    // Skip query if no debounced search value
  });
  const { data: productSearchData, loading: productSearchDataLoading } = useProductSearchQuery({
    variables: { first: 10, search: debouncedSearchValue },
    skip: !debouncedSearchValue
    // Skip query if no debounced search value
  });
  const highlightText = (text, searchValue2) => {
    if (!searchValue2) return text;
    const regex = new RegExp(`(${searchValue2})`, "i");
    const parts = text.split(regex);
    return parts.map((part) => /* @__PURE__ */ jsx28(
      "span",
      {
        className: cn(
          part.toLowerCase() !== searchValue2.toLowerCase() ? "font-bold" : ""
        ),
        children: part
      },
      part
    ));
  };
  const focusOut = useCallback4(
    (e) => {
      if (!e.relatedTarget?.closest("#suggestions-list")) {
        setTimeout(() => setIsFocused(false), 150);
      }
    },
    [setIsFocused]
  );
  const handleFocusSet = useCallback4(
    (value) => () => {
      setIsFocused(value);
    },
    [setIsFocused]
  );
  const handleKeyDown = useCallback4(
    (e) => {
      if (e.key === "Enter" && !isEmpty(searchValue)) {
        router.push(
          `/browse/q-${encodeURIComponent(
            searchValue?.toLocaleLowerCase()?.replaceAll(" ", "-")
          )}`
        );
      }
    },
    [searchValue, router]
  );
  const isNoResults = isEmpty(autoSuggestData?.autoSuggest) && !productSearchDataLoading && !autoSuggestLoading && isEmpty(productSearchData?.productSearch?.edges) && !isEmpty(debouncedSearchValue);
  return /* @__PURE__ */ jsxs20("div", { className: "relative z-30 flex h-12 flex-col max-md:ml-0 max-md:w-full", children: [
    isFocused && /* @__PURE__ */ jsx28(
      "div",
      {
        className: "fixed inset-0 z-40 bg-black/50",
        onClick: handleFocusSet(false)
      }
    ),
    /* @__PURE__ */ jsxs20("div", { className: `relative ${isFocused ? "px-5" : ""} z-50`, children: [
      /* @__PURE__ */ jsx28(
        "span",
        {
          className: `absolute ${isFocused ? "left-8 hidden lg:block" : "left-3"} top-1/2 z-50 -translate-y-1/2 text-grey-500`,
          children: /* @__PURE__ */ jsx28(Search, { size: 24 })
        }
      ),
      /* @__PURE__ */ jsx28(
        "span",
        {
          className: cn(
            "absolute",
            isFocused ? "left-8 block lg:hidden" : "left-3 hidden",
            "top-1/2 z-50 -translate-y-1/2 text-grey-500"
          ),
          children: /* @__PURE__ */ jsx28(ArrowLeft, { size: 24, onClick: handleFocusSet(false) })
        }
      ),
      /* @__PURE__ */ jsx28(
        Input,
        {
          placeholder: "Search",
          type: "search",
          value: searchValue,
          onChange: handleInputChange,
          className: "h-12 rounded-full bg-grey-100 pl-12 placeholder:text-base placeholder:text-grey-500",
          onFocus: handleFocusSet(true),
          onBlur: focusOut,
          onKeyDown: handleKeyDown
        }
      )
    ] }),
    isFocused && /* @__PURE__ */ jsxs20(
      "div",
      {
        id: "suggestions-list",
        className: "absolute z-40 -mt-3 w-full rounded-xl border bg-white pt-14 shadow-md",
        children: [
          /* @__PURE__ */ jsx28("div", { className: "mt-4 block h-1 bg-blue-600 lg:hidden" }),
          /* @__PURE__ */ jsx28("div", { children: isEmpty(autoSuggestData?.autoSuggest) && isEmpty(productSearchData?.productSearch?.edges) && /* @__PURE__ */ jsxs20("div", { children: [
            /* @__PURE__ */ jsx28("h3", { className: "py-4 pl-6 text-sm font-semibold text-grey-old-900", children: isNoResults ? /* @__PURE__ */ jsxs20(Fragment8, { children: [
              /* @__PURE__ */ jsxs20("p", { className: "mb-4 mt-2 text-sm font-normal", children: [
                'No results for "',
                debouncedSearchValue,
                '"'
              ] }),
              /* @__PURE__ */ jsx28("p", { children: "You might be interested in these popular searches" })
            ] }) : topSearchTitle }),
            /* @__PURE__ */ jsx28("div", { className: "flex flex-wrap gap-2 px-5 pb-3", children: topSearches?.map((data) => /* @__PURE__ */ jsxs20(
              Link9,
              {
                className: "cursor-pointer rounded-full border border-grey-300 px-3 py-1.5 text-sm font-medium leading-sm text-grey-600 transition",
                href: data.url,
                children: [
                  /* @__PURE__ */ jsx28(Search, { className: "mr-1 inline-block size-4" }),
                  data.label
                ]
              },
              data.label + data.url
            )) })
          ] }) }),
          /* @__PURE__ */ jsx28("div", { children: /* @__PURE__ */ jsxs20("div", { className: "mx-0 my-6 flex h-[calc(100vh-225px)] flex-col lg:mx-10 lg:h-full", children: [
            !isEmpty(autoSuggestData?.autoSuggest) && /* @__PURE__ */ jsxs20(Fragment8, { children: [
              /* @__PURE__ */ jsx28("p", { className: "flex h-10 items-center pl-4 text-sm text-grey-500 lg:pl-6", children: "Suggested searches" }),
              autoSuggestData?.autoSuggest?.map((data, index) => /* @__PURE__ */ jsx28(
                Link9,
                {
                  href: getAUProductUrl("", data?.text || ""),
                  className: "h-10 w-max cursor-pointer px-6 py-2 text-base text-grey-old-900",
                  children: highlightText(
                    data?.text || "No suggestion text available",
                    debouncedSearchValue
                  )
                },
                `${data?.text}_${index}`
              ))
            ] }),
            !isEmpty(productSearchData?.productSearch?.edges) && /* @__PURE__ */ jsxs20(Fragment8, { children: [
              /* @__PURE__ */ jsx28("p", { className: "flex h-10 items-center pl-4 text-sm text-grey-500 lg:pl-6", children: "Suggested products" }),
              productSearchData?.productSearch?.edges.map((data) => {
                return /* @__PURE__ */ jsxs20(
                  Link9,
                  {
                    href: getAUProductUrl(
                      data.node.productName || "",
                      data.node.conditionName || ""
                    ),
                    className: "flex h-14 cursor-pointer items-center gap-3 px-4 text-sm lg:px-6",
                    children: [
                      /* @__PURE__ */ jsx28("div", { className: "size-10 rounded-md bg-grey-50 p-1", children: /* @__PURE__ */ jsx28(
                        Image11,
                        {
                          src: data?.node?.image && data.node.image !== null ? data.node.image : "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb5238974f3ce4d25bb6c1d277bff1a7d",
                          alt: data?.node?.productName || "",
                          width: 40,
                          height: 40,
                          objectFit: "cover",
                          className: "relative size-8"
                        }
                      ) }),
                      /* @__PURE__ */ jsxs20("div", { className: "flex flex-col", children: [
                        /* @__PURE__ */ jsx28("p", { className: "text-base text-grey-old-900", children: data?.node?.productName || "" }),
                        /* @__PURE__ */ jsx28("p", { children: /* @__PURE__ */ jsx28(
                          StockBadge_default,
                          {
                            status: StockBadgeValue[data?.node?.stockStatus],
                            className: "flex h-5 min-h-1 items-center bg-transparent pl-0 shadow-none",
                            from: "search"
                          }
                        ) })
                      ] })
                    ]
                  },
                  `${data?.node?.productName}_${data?.node?.conditionName}`
                );
              })
            ] })
          ] }) })
        ]
      }
    )
  ] });
};
var SearchBar_default = SearchBar;

// src/components/Header/HeaderMain.tsx
import { jsx as jsx29, jsxs as jsxs21 } from "react/jsx-runtime";
var HeaderMain = ({
  topImageUrl,
  topLabel,
  logoUrl,
  topSearchTitle,
  topSearch,
  topBar = true,
  mobileLogoUrl,
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
  myAccountMenu,
  loginRoute,
  viewBasketRoute
}) => {
  const [isSidebarOpen, setSidebarOpen] = useState7(false);
  const [selectedCategory, setSelectedCategory] = useState7("");
  const [isFocused, setIsFocused] = useState7(false);
  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };
  const { data } = useCategoriesQuery({
    variables: { first: 6 }
  });
  const categoriesData = useMemo2(() => {
    if (data?.categories?.edges) {
      return data.categories.edges.map((edge) => ({
        name: edge.node.name,
        slug: edge.node.slug
      }));
    }
    return [];
  }, [data]);
  return /* @__PURE__ */ jsxs21(
    "header",
    {
      className: "relative box-border flex h-auto shrink-0 flex-col bg-white",
      "aria-label": "Page header",
      children: [
        topBar && /* @__PURE__ */ jsxs21("div", { className: "flex items-center justify-center bg-blue-600 py-1 text-white lg:py-2", children: [
          topImageUrl && /* @__PURE__ */ jsx29(
            Image12,
            {
              loading: "lazy",
              src: topImageUrl || "",
              alt: "Company Logo",
              className: "!relative mr-2 box-border !size-3 shrink-0 overflow-hidden",
              fill: true
            }
          ),
          /* @__PURE__ */ jsx29("span", { className: "text-sm", children: topLabel })
        ] }),
        /* @__PURE__ */ jsxs21(
          "div",
          {
            className: cn(
              "container relative block items-center justify-between py-0 lg:flex lg:py-3 lg:pt-5",
              isFocused ? "px-0" : ""
            ),
            children: [
              /* @__PURE__ */ jsxs21("div", { className: "flex items-center justify-between pt-4 md:pt-0 lg:block", children: [
                /* @__PURE__ */ jsxs21("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsx29(
                    Button,
                    {
                      className: "flex items-center p-2 text-gray-800 lg:hidden",
                      onClick: toggleSidebar,
                      "aria-label": "Toggle menu 1",
                      variant: "textGrey",
                      children: isSidebarOpen ? /* @__PURE__ */ jsx29(X2, { size: 24 }) : /* @__PURE__ */ jsx29(Menu, { size: 24, className: "!size-6" })
                    }
                  ),
                  /* @__PURE__ */ jsx29(
                    logo_default,
                    {
                      src: logoUrl,
                      height: 32,
                      width: 130,
                      mobileLogoUrl,
                      isSidebarOpen
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx29("div", { children: /* @__PURE__ */ jsx29("div", { className: "lg:hidden", children: /* @__PURE__ */ jsx29(
                  NavItems_default,
                  {
                    isSidebarOpen,
                    myAccountMenu,
                    loginRoute,
                    viewBasketRoute
                  }
                ) }) })
              ] }),
              /* @__PURE__ */ jsx29(
                "div",
                {
                  className: cn(
                    "mx-0 grow py-4 md:py-5 lg:mx-5 lg:block lg:py-0",
                    isFocused ? "absolute -top-8 h-full w-full lg:relative lg:top-0 lg:w-auto" : ""
                  ),
                  children: /* @__PURE__ */ jsx29(
                    SearchBar_default,
                    {
                      setIsFocused,
                      isFocused,
                      topSearchTitle,
                      topSearches: topSearch
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsx29("div", { className: "hidden lg:flex", children: /* @__PURE__ */ jsx29(
                NavItems_default,
                {
                  isSidebarOpen: true,
                  myAccountMenu,
                  loginRoute,
                  viewBasketRoute
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsx29("div", { className: "block h-1 bg-blue-600 lg:hidden" }),
        /* @__PURE__ */ jsx29(
          "div",
          {
            className: `absolute left-0 top-0 z-40 w-full bg-white shadow-lg lg:h-full ${isSidebarOpen ? "translate-x-0 rounded-b-xl" : "-translate-x-full"} transition-transform duration-300 lg:hidden`,
            children: /* @__PURE__ */ jsxs21("div", { className: "flex h-full flex-col", children: [
              /* @__PURE__ */ jsxs21("div", { className: "bg-blue-600 px-4 py-3", children: [
                /* @__PURE__ */ jsxs21("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxs21("div", { className: "flex items-center", children: [
                    /* @__PURE__ */ jsx29("div", { className: "mr-4", children: /* @__PURE__ */ jsx29(
                      logo_default,
                      {
                        src: logoUrl,
                        height: 40,
                        width: 40,
                        mobileLogoUrl,
                        isSidebarOpen
                      }
                    ) }),
                    /* @__PURE__ */ jsxs21(
                      Button,
                      {
                        className: "flex flex-col items-center gap-0 p-0 text-gray-800 lg:hidden",
                        onClick: toggleSidebar,
                        "aria-label": "Toggle menu",
                        variant: "textGrey",
                        size: "xl",
                        children: [
                          isSidebarOpen ? /* @__PURE__ */ jsx29(X2, { size: 24, className: "!size-6 text-white" }) : /* @__PURE__ */ jsx29(Menu, { size: 24 }),
                          /* @__PURE__ */ jsx29("p", { className: "text-sm text-white", children: "Close" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsx29("div", { children: /* @__PURE__ */ jsx29("nav", { className: "", children: /* @__PURE__ */ jsx29(
                    NavItems_default,
                    {
                      isSidebarOpen,
                      myAccountMenu,
                      loginRoute,
                      viewBasketRoute
                    }
                  ) }) })
                ] }),
                /* @__PURE__ */ jsx29("div", { className: "grow pt-3 lg:flex", children: /* @__PURE__ */ jsx29(
                  SearchBar_default,
                  {
                    setIsFocused,
                    isFocused,
                    topSearchTitle,
                    topSearches: topSearch
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsx29("div", { className: "block lg:hidden", children: isSidebarOpen && /* @__PURE__ */ jsx29(
                BottomHeader_default,
                {
                  selectedCategory,
                  setSelectedCategory,
                  isSidebarOpen,
                  categories: categoriesData,
                  textForAdviceSupportSection,
                  textForAdviceSupportUrl
                }
              ) })
            ] })
          }
        ),
        isSidebarOpen && /* @__PURE__ */ jsx29(
          "div",
          {
            className: "fixed inset-0 z-30 bg-black/50 lg:hidden",
            onClick: toggleSidebar,
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsx29("div", { className: "hidden lg:block", children: !isSidebarOpen && /* @__PURE__ */ jsx29(
          BottomHeader_default,
          {
            selectedCategory,
            setSelectedCategory,
            isSidebarOpen,
            categories: categoriesData,
            textForAdviceSupportSection,
            textForAdviceSupportUrl
          }
        ) })
      ]
    }
  );
};
var HeaderMain_default = HeaderMain;

// src/components/Header/Header.tsx
import { jsx as jsx30, jsxs as jsxs22 } from "react/jsx-runtime";
var Header2 = ({
  topImageUrl,
  topLabel,
  logoUrl,
  topSearchTitle,
  topSearch,
  topBar = true,
  mobileLogoUrl,
  textForAdviceSupportSection,
  textForAdviceSupportUrl,
  myAccountMenu,
  loginRoute,
  viewBasketRoute
}) => {
  return /* @__PURE__ */ jsxs22(ApolloProvider_default, { children: [
    process.env.NEXT_PUBLIC_NODE_ENV === "stage" && /* @__PURE__ */ jsx30(MarkerComponent_default, {}),
    /* @__PURE__ */ jsx30("main", { children: /* @__PURE__ */ jsx30(AuthProvider, { children: /* @__PURE__ */ jsx30(RedirectRoute_default, { children: /* @__PURE__ */ jsx30(ClientRootLayout, { children: /* @__PURE__ */ jsx30(
      HeaderMain_default,
      {
        topImageUrl,
        topLabel,
        logoUrl,
        topSearchTitle,
        topSearch,
        topBar,
        mobileLogoUrl,
        textForAdviceSupportSection,
        textForAdviceSupportUrl,
        myAccountMenu,
        loginRoute,
        viewBasketRoute
      }
    ) }) }) }) }),
    /* @__PURE__ */ jsx30(Toaster, {})
  ] });
};
var Header_default = Header2;

// src/components/Header/HeaderConfig.ts
var HeaderConfig = {
  name: "Header",
  image: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Ff37c8653724b411886a57f0ce7ad8dc8",
  inputs: [
    {
      name: "topBar",
      type: "boolean",
      defaultValue: true,
      friendlyName: "Top bar visibility",
      helperText: "Toggle to top announcement bar is visible or not."
    },
    {
      name: "topImageUrl",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      friendlyName: "Top bar image",
      helperText: "Toggle to top announcement bar is visible or not."
    },
    {
      name: "topLabel",
      friendlyName: "A heading or introductory text",
      defaultValue: "Free next day delivery on orders over \xA335",
      type: "text",
      required: true
    },
    {
      name: "logoUrl",
      friendlyName: "Header Logo",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true
    },
    {
      name: "MobileLogoUrl",
      friendlyName: "Header Logo for Mobile and Tablet",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true
    },
    {
      name: "topSearchTitle",
      friendlyName: "Top search title",
      defaultValue: "Top searches on Simple",
      type: "string",
      required: true
    },
    {
      name: "textForAdviceSupportSection",
      friendlyName: "Text for advice and support label",
      defaultValue: "Advice & support",
      type: "string",
      required: true
    },
    {
      name: "textForAdviceSupportUrl",
      friendlyName: "Text for advice and support Url",
      defaultValue: "/Advice&support",
      type: "string",
      required: true
    },
    {
      name: "topSearch",
      type: "list",
      required: true,
      subFields: [
        {
          name: "label",
          friendlyName: "Labels for Search",
          type: "string",
          required: true
        },
        {
          name: "url",
          friendlyName: "Url for Above label",
          type: "string",
          required: true
        }
      ]
    },
    {
      name: "myAccountMenu",
      friendlyName: "My Account Menu",
      type: "list",
      required: true,
      subFields: [
        {
          name: "icon",
          friendlyName: "Menu Icon",
          type: "file",
          allowedFileTypes: ["jpeg", "png", "webp", "svg"],
          required: true
        },
        {
          name: "label",
          friendlyName: "Menu Label",
          type: "string",
          required: true
        },
        {
          name: "url",
          friendlyName: "Redirection URL",
          type: "string",
          required: true
        },
        {
          name: "showBadge",
          friendlyName: "Show Badge",
          type: "boolean"
        },
        {
          name: "badgeNumber",
          friendlyName: "Badge Number",
          type: "number",
          showIf(options) {
            return options.get("showBadge");
          }
        },
        {
          name: "showDivider",
          friendlyName: "Show Divider",
          type: "boolean"
        }
      ]
    },
    {
      name: "loginRoute",
      friendlyName: "Route to redirect to login page",
      defaultValue: "/login",
      type: "string",
      required: false
    },
    {
      name: "viewBasketRoute",
      friendlyName: "Route to redirect to basket page when clicking on View Basket button",
      defaultValue: "/basket",
      type: "string",
      required: false
    }
  ]
};

// src/index.tsx
var index_default = { Header: Header_default, HeaderConfig, Footer: Footer_default, FooterConfig };
export {
  Footer_default as Footer,
  FooterConfig,
  Header_default as Header,
  HeaderConfig,
  index_default as default
};
//# sourceMappingURL=index.js.map