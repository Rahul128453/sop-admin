"use strict";
"use client";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.tsx
var index_exports = {};
__export(index_exports, {
  AuthContext: () => AuthContext,
  AuthProvider: () => AuthProvider,
  Footer: () => Footer_default,
  FooterConfig: () => FooterConfig,
  Header: () => Header_default,
  HeaderConfig: () => HeaderConfig,
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);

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
styleInject('@tailwind base;\n@tailwind components;\n@tailwind utilities;\nhtml {\n  scroll-behavior: smooth;\n}\n.pr-do-not-use-dbff-a-179hcsm {\n  display: none;\n}\ndiv.pr-do-not-use-baee-a-1bhhqx0 {\n  justify-content: start !important;\n}\n.pr-do-not-use-adfb-a-fgur50 {\n  margin-top: 15px;\n}\ndiv.pr-do-not-use-baee-a-x7t9kj {\n  width: 150px;\n}\n@layer utilities {\n  .text-balance {\n    text-wrap: balance;\n  }\n  .no-scrollbar::-webkit-scrollbar {\n    display: none;\n  }\n  .no-scrollbar {\n    -ms-overflow-style: none;\n    scrollbar-width: none;\n  }\n}\n@layer base {\n  :root {\n    --background: 0 0% 100%;\n    --foreground: 240 10% 3.9%;\n    --card: 0 0% 100%;\n    --card-foreground: 240 10% 3.9%;\n    --popover: 0 0% 100%;\n    --popover-foreground: 240 10% 3.9%;\n    --primary: 240 5.9% 10%;\n    --primary-foreground: 0 0% 98%;\n    --secondary: 240 4.8% 95.9%;\n    --secondary-foreground: 240 5.9% 10%;\n    --muted: 240 4.8% 95.9%;\n    --muted-foreground: 240 3.8% 46.1%;\n    --accent: 240 4.8% 95.9%;\n    --accent-foreground: 240 5.9% 10%;\n    --destructive: 0 84.2% 60.2%;\n    --destructive-foreground: 0 0% 98%;\n    --border: 240 5.9% 90%;\n    --input: 240 5.9% 90%;\n    --ring: 240 10% 3.9%;\n    --chart-1: 12 76% 61%;\n    --chart-2: 173 58% 39%;\n    --chart-3: 197 37% 24%;\n    --chart-4: 43 74% 66%;\n    --chart-5: 27 87% 67%;\n    --radius: 0.5rem;\n  }\n  .dark {\n    --background: 240 10% 3.9%;\n    --foreground: 0 0% 98%;\n    --card: 240 10% 3.9%;\n    --card-foreground: 0 0% 98%;\n    --popover: 240 10% 3.9%;\n    --popover-foreground: 0 0% 98%;\n    --primary: 0 0% 98%;\n    --primary-foreground: 240 5.9% 10%;\n    --secondary: 240 3.7% 15.9%;\n    --secondary-foreground: 0 0% 98%;\n    --muted: 240 3.7% 15.9%;\n    --muted-foreground: 240 5% 64.9%;\n    --accent: 240 3.7% 15.9%;\n    --accent-foreground: 0 0% 98%;\n    --destructive: 0 62.8% 30.6%;\n    --destructive-foreground: 0 0% 98%;\n    --border: 240 3.7% 15.9%;\n    --input: 240 3.7% 15.9%;\n    --ring: 240 4.9% 83.9%;\n    --chart-1: 220 70% 50%;\n    --chart-2: 160 60% 45%;\n    --chart-3: 30 80% 55%;\n    --chart-4: 280 65% 60%;\n    --chart-5: 340 75% 55%;\n  }\n  *,\n  *::before,\n  *::after {\n    @apply box-border;\n  }\n  body {\n    @apply m-0 p-0;\n  }\n  .gradient-div:after {\n    @apply absolute inset-x-0 top-1/2 h-[325px] rounded-full blur-[170px];\n    content: "";\n    background: -moz-radial-gradient(center, ellipse cover, rgba(44, 106, 239, 0.3) 0%, rgba(125, 185, 232, 0) 100%);\n    background: -webkit-gradient(radial, center center, 0px, center center, 100%, color-stop(0%, rgba(44, 106, 239, 0.3)), color-stop(100%, rgba(125, 185, 232, 0)));\n    background: -webkit-radial-gradient(center, ellipse cover, rgba(44, 106, 239, 0.3) 0%, rgba(125, 185, 232, 0) 100%);\n    background: -o-radial-gradient(center, ellipse cover, rgba(44, 106, 239, 0.3) 0%, rgba(125, 185, 232, 0) 100%);\n    background: -ms-radial-gradient(center, ellipse cover, rgba(44, 106, 239, 0.3) 0%, rgba(125, 185, 232, 0) 100%);\n    background:\n      radial-gradient(\n        ellipse at center,\n        rgba(44, 106, 239, 0.3) 0%,\n        rgba(125, 185, 232, 0) 100%);\n    filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#4d2c6aef", endColorstr="#007db9e8", GradientType=1);\n  }\n  ol,\n  ul,\n  menu {\n    list-style: initial;\n    margin: initial;\n    padding: revert;\n  }\n  ol {\n    list-style: auto;\n  }\n}\ndiv.pac-container {\n  display: flex;\n  flex-direction: column;\n  background-color: #ffffff;\n  padding: 4px;\n  gap: 2px;\n  border-radius: 12px;\n  border: none;\n  box-shadow:\n    0px 8px 40px 0px #0000000a,\n    0px 2px 5px 0px #0000000d,\n    0px 0px 2px 0px #00000026;\n}\ndiv.pac-container:after {\n  content: none !important;\n}\ndiv.pac-item {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  text-align: left;\n  background-color: #ffffff;\n  padding: 10px 16px;\n  border-radius: 8px;\n  border: none;\n  font-size: 16px !important;\n  font-family: "DM Sans", sans-serif !important;\n  width: 100%;\n}\ndiv.pac-item-query,\ndiv.pac-item span {\n  font-size: 16px !important;\n  font-weight: 400 !important;\n  font-family: "DM Sans", sans-serif !important;\n}\ndiv.pac-item:hover {\n  background-color: #f2f4f7 !important;\n  text-decoration: underline !important;\n}\ndiv.pac-item::after {\n  content: "+";\n  font-size: 20px;\n  opacity: 0;\n  transition: opacity 0.2s ease-in-out;\n  position: absolute;\n  right: 16px;\n}\ndiv.pac-item:hover::after {\n  opacity: 1;\n}\n.pac-icon,\n.pac-icon-marker {\n  display: none !important;\n}\nbutton:focus-visible {\n  outline: none !important;\n  box-shadow: 0 0 0 2px #ff3e1d !important;\n}\n');

// src/components/context/AuthContext.tsx
var import_react = require("react");

// src/hooks/use-toast.ts
var React = __toESM(require("react"), 1);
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
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}
var formatUrl = (url) => {
  return url?.toLowerCase()?.replaceAll(" ", "-");
};
var getAUTreatmentUrl = (condition) => {
  const rawPath = `/${formatUrl(condition)}`;
  if (typeof window !== "undefined") {
    const basePath = "/users";
    const currentPath = window.location.pathname;
    if (currentPath.startsWith(basePath)) {
      return rawPath;
    }
  }
  return rawPath;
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
      `/api/cookie/${cookieName ? "?cookieName=" + cookieName : ""}`,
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
var TOKEN_REFRESH_COOLDOWN_MS = 24 * 60 * 60 * 1e3;
var shouldRefreshToken = async (error) => {
  if (HAS_API_REFRESH_TOKEN_CHANGED) return false;
  const token = await handleGetCookie("token");
  const refreshToken = await handleGetCookie("refreshToken");
  if (!token?.value || !refreshToken?.value) return false;
  const lastRefresh = await handleGetCookie("lastTokenRefresh");
  const now = Date.now();
  if (lastRefresh?.value) {
    const lastRefreshTime = Number(lastRefresh.value);
    if (!isNaN(lastRefreshTime) && now - lastRefreshTime < TOKEN_REFRESH_COOLDOWN_MS) {
      return false;
    }
  }
  return error.statusCode === 401;
};
var handleSetCookie = async (cookieToSet) => {
  try {
    await fetch("/api/cookie/", {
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
    const refreshTokenValue = (await handleGetCookie("refreshToken"))?.value;
    const generateTokenResponse = await fetchRequest(
      "auth/generate-token",
      "POST",
      {
        refresh_token: refreshTokenValue
      },
      "auth"
    );
    const { data: refreshTokenData, success: refreshTokenSuccess } = generateTokenResponse || {};
    if (!refreshTokenSuccess || !refreshTokenData?.data?.access_token || !refreshTokenData?.data?.refresh_token) {
      await handleSessionExpiration();
      throw new Error("Token refresh failed");
    }
    await handleSetCookie({
      name: "token",
      value: refreshTokenData.data.access_token
    });
    await handleSetCookie({
      name: "refreshToken",
      value: refreshTokenData.data.refresh_token
    });
    await handleSetCookie({
      name: "tokenRefreshedAt",
      value: String(Date.now())
    });
    const retryHeaders = {
      ...headers,
      Authorization: `Bearer ${refreshTokenData.data.access_token}`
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
    await fetch("/api/cookie/", {
      method: "DELETE"
    });
  } catch (error) {
    return error;
  }
};
var handleSessionExpiration = async () => {
  await handleDeleteCookie();
  localStorage.removeItem("lastActivity");
  toast({
    title: "Session Expired",
    description: "You have been logged out due to token expiration.",
    variant: "destructive"
  });
};
var HAS_API_REFRESH_TOKEN_CHANGED = false;
var fetchRequest = async (endPoint, method, body = null, authFor, headers = {
  "Content-Type": "application/json",
  "x-api-key": process.env.NEXT_PUBLIC_API_KEY ?? ""
}) => {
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
    if (await shouldRefreshToken(err)) {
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
var getInputSpacing = ({
  type,
  fieldDescription,
  fieldValidated,
  IconRight,
  IconLeft
}) => {
  const variantStyles = {
    iconRightClass: "",
    iconRightInputClass: "",
    iconLeftClass: "",
    iconLeftInputClass: "",
    fieldDescriptionClass: "",
    passwordClass: ""
  };
  if (IconLeft) {
    variantStyles.iconLeftClass = cn("left-4 top-[1.05rem]");
    variantStyles.iconLeftInputClass = cn("pl-12");
  }
  if (fieldValidated) {
    variantStyles.iconRightInputClass = cn("pr-12");
  }
  if (IconRight || type === "password") {
    if (fieldDescription) {
      variantStyles.iconRightInputClass = cn("pr-[4.5rem]");
      variantStyles.fieldDescriptionClass = cn("right-12");
    } else {
      variantStyles.iconRightInputClass = cn("pr-[3.25rem]");
    }
    variantStyles.iconRightClass = cn("right-4 top-[1.05rem]");
  }
  if (type === "password") {
    if (fieldValidated) {
      variantStyles.iconRightInputClass = cn("pr-[4.5rem]");
      variantStyles.passwordClass = cn("right-12 top-[1.05rem]");
    } else {
      variantStyles.iconRightInputClass = cn("pr-[3.25rem]");
      variantStyles.passwordClass = cn("right-4 top-[1.05rem]");
    }
    if (fieldDescription) {
      variantStyles.iconRightInputClass = cn("pr-[4.5rem]");
    } else {
      variantStyles.iconRightInputClass = cn("pr-[3.25rem]");
    }
  }
  if (fieldDescription && !IconRight && type !== "password") {
    variantStyles.iconRightInputClass = cn("pr-10");
  }
  return variantStyles;
};
var removeOverflowClass = () => {
  document.body.classList.remove("overflow-hidden");
};
var addOverflowClass = () => {
  document.body.classList.add("overflow-hidden");
};
var normalizePath = (path) => path.replace(/\/+$/, "") || "/";

// src/components/context/AuthContext.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var AuthContext = (0, import_react.createContext)(
  void 0
);
var AuthProvider = ({
  children
}) => {
  const [user, setUser] = (0, import_react.useState)(null);
  const [loading, setLoading] = (0, import_react.useState)(true);
  (0, import_react.useEffect)(() => {
    const initializeUserData = async () => {
      try {
        const data = await handleGetCookie("authUser");
        if (data?.value) {
          setUser(JSON.parse(data.value));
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
  const logout = (0, import_react.useCallback)(async () => {
    try {
      const token = await handleGetCookie("token");
      if (!token?.value) {
        throw new Error("Token not found. Unable to log out.");
      } else {
        await fetchRequest(
          "auth/logout",
          "POST",
          {
            user_id: user?.id,
            token: token.value
          },
          "auth"
        );
      }
      setUser(null);
      await handleDeleteCookie();
      localStorage.removeItem("authUser");
      localStorage.removeItem("lastActivity");
      toast({
        title: "Successfully logged out",
        description: "You have been signed out of your account.",
        variant: "success"
      });
      window.location.href = `${window.location.origin}/login`;
    } catch {
      toast({
        title: "Request Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive"
      });
    }
  }, [user?.id]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, { value: { user, loading, logout, setUser }, children });
};
var useAuth = () => {
  const context = (0, import_react.useContext)(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// src/components/ui/toast.tsx
var ToastPrimitives = __toESM(require("@radix-ui/react-toast"), 1);
var import_class_variance_authority = require("class-variance-authority");
var import_lucide_react = require("lucide-react");
var React3 = __toESM(require("react"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
var ToastProvider = ToastPrimitives.Provider;
var ToastViewport = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
  ToastPrimitives.Viewport,
  {
    ref,
    className: cn(
      "fixed z-[100] flex max-h-screen w-full flex-col-reverse p-4",
      "bottom-0 right-0 sm:bottom-auto sm:top-0 sm:flex-col md:max-w-[420px]",
      className
    ),
    ...props
  }
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;
var toastVariants = (0, import_class_variance_authority.cva)(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive: "group !border-[#EF4343] !bg-[#EF4343] !text-[#FAFAFA]",
        success: "bg-success-old-600 text-white"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
var Toast = React3.forwardRef(({ className, variant, children, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    ToastPrimitives.Root,
    {
      ref,
      className: cn(toastVariants({ variant }), className),
      ...props,
      children: [
        children,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ToastClose, { variant })
      ]
    }
  );
});
Toast.displayName = ToastPrimitives.Root.displayName;
var ToastAction = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
var ToastClose = React3.forwardRef(({ className, variant, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
  ToastPrimitives.Close,
  {
    ref,
    className: cn(
      "absolute right-2 top-2 rounded-md p-1 transition-opacity focus:outline-none focus:ring-2",
      variant === "default" ? "text-black hover:text-black focus:ring-gray-300" : "text-white hover:text-white focus:ring-white",
      className
    ),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.X, { className: "size-4" })
  }
));
ToastClose.displayName = ToastPrimitives.Close.displayName;
var ToastTitle = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
  ToastPrimitives.Title,
  {
    ref,
    className: cn(
      "text-sm font-semibold",
      className,
      "max-w-full overflow-hidden whitespace-normal break-words"
    ),
    ...props
  }
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;
var ToastDescription = React3.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
  ToastPrimitives.Description,
  {
    ref,
    className: cn(
      "text-sm opacity-90",
      className,
      "max-w-full overflow-hidden whitespace-normal break-words"
    ),
    ...props
  }
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

// src/components/ui/toaster.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Toaster() {
  const { toasts } = useToast();
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(ToastProvider, { children: [
    toasts.map(function({ id, title, description, action, ...props }) {
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Toast, { ...props, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid gap-1", children: [
          title && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ToastTitle, { children: title }),
          description && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ToastDescription, { children: description })
        ] }),
        action,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ToastClose, {})
      ] }, id);
    }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ToastViewport, {})
  ] });
}

// src/hooks/useActivityTracker.ts
var import_navigation = require("next/navigation");
var import_react2 = require("react");
var useActivityTracker = () => {
  const router = (0, import_navigation.useRouter)();
  const { logout } = useAuth();
  (0, import_react2.useEffect)(() => {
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
var import_client2 = require("@apollo/client");

// src/lib/apollo-client.ts
var import_client = require("@apollo/client");
var BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
if (!BASE_URL) {
  throw new Error("\u274C Missing NEXT_PUBLIC_API_BASE_URL in .env.local");
}
var httpLink = new import_client.HttpLink({
  uri: `${BASE_URL}/graphql/`,
  credentials: "same-origin"
});
async function getLocalToken() {
  return await handleGetCookie("token");
}
function getSessionToken() {
  return typeof window !== "undefined" ? sessionStorage.getItem("token") : null;
}
var authMiddleware = new import_client.ApolloLink((operation, forward) => {
  return new import_client.Observable((observer) => {
    (async () => {
      const authHeaders = {};
      let token = null;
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
          ...authHeaders
        }
      }));
      const subscriber = forward(operation).subscribe({
        next: observer.next.bind(observer),
        error: observer.error.bind(observer),
        complete: observer.complete.bind(observer)
      });
      return () => subscriber.unsubscribe();
    })();
  });
});
var client = new import_client.ApolloClient({
  uri: `${BASE_URL}/graphql/`,
  cache: new import_client.InMemoryCache(),
  link: typeof window === "undefined" ? httpLink : import_client.ApolloLink.from([authMiddleware, httpLink])
});
var apollo_client_default = client;

// src/lib/ApolloProvider.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var ApolloProviderWrapper = ({
  children
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_client2.ApolloProvider, { client: apollo_client_default, children });
};
var ApolloProvider_default = ApolloProviderWrapper;

// src/components/ClientRootLayout.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function ClientRootLayout({
  children
}) {
  useActivityTracker_default();
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(ApolloProvider_default, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("main", { children }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Toaster, {})
  ] });
}

// src/components/MarkerComponent.tsx
var import_browser = __toESM(require("@marker.io/browser"), 1);
var import_react3 = require("react");
var PROJECT_ID = process.env.NEXT_PUBLIC_MARKER_PROJECT_ID ?? "";
var MarkerComponent = () => {
  (0, import_react3.useEffect)(() => {
    import_browser.default.loadWidget({
      project: PROJECT_ID
    });
  }, []);
  return null;
};
var MarkerComponent_default = MarkerComponent;

// src/components/RedirectRoute.tsx
var import_navigation2 = require("next/navigation");
var import_react4 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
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
  const pathnameFromHook = (0, import_navigation2.usePathname)();
  const { user, loading } = useAuth();
  (0, import_react4.useEffect)(() => {
    const setRedirectPath = async () => {
      const rawPath = typeof window !== "undefined" ? window.location.pathname : pathnameFromHook;
      const currentPath = normalizePath(rawPath);
      if (!user && !EXCLUDED_PATHS.includes(currentPath)) {
        await handleSetCookie({
          name: "redirectPath",
          value: encodeURI(currentPath)
        });
      }
    };
    if (!loading) {
      setRedirectPath();
    }
  }, [loading, pathnameFromHook, user]);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_jsx_runtime6.Fragment, { children });
};
var RedirectRoute_default = RedirectRoute;

// src/components/Footer/FooterMain.tsx
var import_lucide_react3 = require("lucide-react");
var import_image4 = __toESM(require("next/image"), 1);
var import_link2 = __toESM(require("next/link"), 1);

// src/components/Footer/Certificate.tsx
var import_image = __toESM(require("next/image"), 1);
var import_jsx_runtime7 = require("react/jsx-runtime");
var Certificate = ({ certificates }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "flex h-7 items-center gap-4", children: certificates && certificates.length > 0 && certificates.map((icon, index) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    "div",
    {
      className: cn(
        "flex flex-col items-center max-md:ml-0 max-md:w-auto",
        icon.height === "Full" && "h-9",
        icon.height === "Medium" && "h-6",
        icon.height === "Small" && "h-4"
      ),
      children: icon?.imageSrc && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        import_image.default,
        {
          src: icon?.imageSrc || "",
          alt: icon?.imageAlt || "",
          className: cn(
            "box-border aspect-auto min-h-3 w-full min-w-5 shrink-0 overflow-hidden object-contain",
            icon.height === "Full" && "h-9",
            icon.height === "Medium" && "h-6",
            icon.height === "Small" && "h-4"
          ),
          height: 24,
          width: 100
        }
      )
    },
    index
  )) });
};
var Certificate_default = Certificate;

// src/components/Footer/AccordionComponent/index.tsx
var import_html_react_parser = __toESM(require("html-react-parser"), 1);

// src/components/ui/accordion.tsx
var AccordionPrimitive = __toESM(require("@radix-ui/react-accordion"), 1);
var import_lucide_react2 = require("lucide-react");
var React4 = __toESM(require("react"), 1);
var import_jsx_runtime8 = require("react/jsx-runtime");
var Accordion = AccordionPrimitive.Root;
var AccordionItem = React4.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AccordionPrimitive.Header, { className: "flex", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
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
          isAccordionIconDefault ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            import_lucide_react2.ChevronDown,
            {
              color: chevronColor,
              className: "size-4 shrink-0 transition-transform duration-200 md:size-5"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              import_lucide_react2.Minus,
              {
                id: "minusicon",
                color: "rgb(102, 112, 133)",
                className: "size-4 shrink-0 transition-transform duration-200 data-[state=closed]:hidden md:size-5"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              import_lucide_react2.Plus,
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
var AccordionContent = React4.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
  AccordionPrimitive.Content,
  {
    ref,
    className: "overflow-hidden text-sm font-normal leading-sm text-grey-600 transition-all md:text-base md:leading-base",
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: cn("pb-4 pt-0", className), children })
  }
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

// src/components/Footer/AccordionComponent/index.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function AccordionComponent({
  accordionItems,
  isAccordionIconDefault = true
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Accordion, { type: "single", collapsible: true, children: accordionItems && accordionItems.length > 0 && accordionItems.map((item, index) => {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      AccordionItem,
      {
        value: `accordion-item-${index}`,
        className: cn(
          "mb-3.5 h-full border-b border-t-0 border-b-grey-200",
          index === accordionItems.length - 1 ? "mb-0" : ""
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            AccordionTrigger,
            {
              id: `accordion-item-${index + 1}`,
              "aria-description": `Trigger to open content of - ${item.headline}`,
              isAccordionIconDefault,
              className: "py-2 text-dark-900 text-base leading-[1.7]",
              children: item.headline
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            AccordionContent,
            {
              "aria-labelledby": `accordion-item-${index + 1}`,
              className: "",
              children: (0, import_html_react_parser.default)(item.content)
            }
          )
        ]
      },
      `accordion-item-${index}`
    );
  }) });
}

// src/components/LinkComponent/linkComponent.tsx
var import_link = __toESM(require("next/link"), 1);
var import_react5 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
function LinkComponent({
  children,
  className,
  onClick,
  ...props
}) {
  const [baseOrigin, setBaseOrigin] = (0, import_react5.useState)("");
  (0, import_react5.useEffect)(() => {
    const isInsideUsersBasePath = window.location.pathname.startsWith("/users/");
    if (isInsideUsersBasePath) {
      setBaseOrigin(window.location.origin);
    }
  }, []);
  if (baseOrigin) {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "a",
      {
        ...props,
        href: baseOrigin + props.href,
        className,
        onClick,
        children
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_link.default, { ...props, prefetch: false, className, onClick, children });
}

// src/components/Footer/Links.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var Links = ({ linksData }) => {
  const accordionItems = linksData && linksData.length > 0 && linksData.map((category) => ({
    headline: category.headline,
    content: `
			<ul className='flex flex-col pl-4'>
				${category.links && category.links.length > 0 ? category.links.map(
      (link, index) => `<li className='mb-4 last:mb-0 list-none pl-0'><a className='text-xs-plus text-dark-900' href="${link.url}" key=${index}>${link.title}</a></li>`
    ).join("") : ""}
			</ul>
		`
  }));
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "hidden gap-8 sm:flex sm:flex-row sm:justify-between", children: linksData && linksData.length > 0 && linksData.map((category, index) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex w-full flex-col gap-6 py-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "text-dark-700 text-xs-plus leading-[1.7]", children: category.headline }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", { className: "flex flex-col gap-3 pl-0 pr-6", children: category.links && category.links.length > 0 && category.links.map((data, index2) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", { className: "list-none", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        LinkComponent,
        {
          href: data.url,
          className: "text-dark-900 hover:text-red-600 text-base font-normal leading-[1.7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600",
          children: data.title
        }
      ) }, index2)) })
    ] }, index)) }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "sm:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      AccordionComponent,
      {
        accordionItems: accordionItems && accordionItems || void 0
      }
    ) })
  ] });
};
var Links_default = Links;

// src/components/Footer/PaymentIcons.tsx
var import_image2 = __toESM(require("next/image"), 1);
var import_jsx_runtime12 = require("react/jsx-runtime");
var PaymentIcons = ({ paymentIcons }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex justify-start gap-3 sm:justify-end", children: paymentIcons && paymentIcons.length > 0 && paymentIcons.map((icon, index) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    "div",
    {
      className: "flex h-6 w-[34px] flex-col rounded border border-grey-200 p-1 max-md:ml-0",
      children: icon.imageSrc && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        import_image2.default,
        {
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

// src/components/Footer/SocialMediaLinks/index.tsx
var import_image3 = __toESM(require("next/image"), 1);
var import_jsx_runtime13 = require("react/jsx-runtime");
var SocialMediaLinks = ({
  socialMedias,
  className,
  wrapperClassName,
  width = 24,
  height = 24,
  isNameVisible = false
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: cn("flex gap-3", wrapperClassName), children: socialMedias?.map((socialMedia, index) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
    LinkComponent,
    {
      href: socialMedia?.mediaUrl || "#",
      target: "_blank",
      rel: "noopener noreferrer",
      className: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600",
      children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex flex-col items-center justify-center gap-y-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "div",
          {
            className: cn(
              "flex size-12 items-center justify-center rounded-full bg-blue-200",
              className || ""
            ),
            children: socialMedia?.imageSrc && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              import_image3.default,
              {
                width,
                height,
                alt: socialMedia?.mediaName,
                src: socialMedia?.imageSrc
              }
            )
          }
        ),
        isNameVisible && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "w-max text-xs capitalize text-grey-old-500", children: socialMedia?.mediaName })
      ] })
    },
    `${socialMedia?.mediaName}_${index}`
  )) });
};
var SocialMediaLinks_default = SocialMediaLinks;

// src/components/Footer/FooterMain.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var FooterMain = ({
  logoUrl,
  socialMedias,
  certificates,
  paymentIcons,
  linksData,
  hours,
  phone,
  email
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
    "footer",
    {
      className: "max-w-full w-full  2xl:mx-auto 2xl:w-full 2xl:max-w-screen-2xl lg:px-6",
      "aria-label": "Footer",
      children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "px-6 lg:px-20 bg-white flex flex-col gap-10 md:gap-2  rounded-[30px] py-8 lg:py-10 lg:mb-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "flex w-full flex-col justify-between gap-8 md:flex-row", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex w-full flex-col gap-10 md:gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex w-full items-center justify-between", children: [
            logoUrl && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              import_image4.default,
              {
                src: logoUrl || "",
                alt: "Simple Online Doctor Logo",
                className: "box-border aspect-[3.58] h-[22.16px] lg:h-[30px] w-[91.48px] lg:w-[120px] shrink-0 overflow-hidden object-contain object-left",
                width: 90,
                height: 30
              }
            ),
            !!socialMedias?.length && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "hidden md:flex", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              SocialMediaLinks_default,
              {
                socialMedias
              }
            ) })
          ] }),
          (!!phone || !!email || !!hours) && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex flex-col gap-2", children: [
            (!!hours || !!phone) && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "flex gap-[7.2px] text-base leading-[1.3]", children: [
              !!phone && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-dark-700", children: "Call us:" }),
              !!hours && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-dark-900", children: hours })
            ] }),
            !!phone && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("p", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react3.Phone, { size: 18 }),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                "a",
                {
                  href: `tel:${phone}`,
                  className: "text-base leading-[1.3] text-dark-900",
                  children: phone
                }
              )
            ] }),
            !!email && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "flex h-auto flex-row items-center gap-2 text-base font-normal leading-7 text-dark-700", children: "Contact us:" }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
                import_link2.default,
                {
                  href: `mailto:${email}`,
                  className: "flex flex-row items-center gap-2 leading-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react3.Mail, { size: 18, className: "text-dark-700" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "text-base text-dark-900", children: email })
                  ]
                }
              )
            ] })
          ] }),
          !!socialMedias?.length && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "flex md:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            SocialMediaLinks_default,
            {
              socialMedias
            }
          ) })
        ] }) }),
        !!linksData?.length && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Links_default, { linksData }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("hr", { className: "hidden my-4 h-px bg-dark-200 sm:flex" }),
        (!!certificates?.length || !!paymentIcons?.length) && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "flex max-h-none flex-col items-start justify-between gap-[37.35px] md:gap-8 md:flex-row lg:max-h-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Certificate_default, { certificates }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(PaymentIcons_default, { paymentIcons })
        ] })
      ] })
    }
  );
};
var FooterMain_default = FooterMain;

// src/components/Footer/Footer.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("main", { children: [
    process.env.NEXT_PUBLIC_NODE_ENV === "stage" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(MarkerComponent_default, {}),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(RedirectRoute_default, { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ClientRootLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Toaster, {})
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
          defaultValue: "https://www.example.com",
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
          defaultValue: "certificate image",
          required: true
        },
        {
          name: "height",
          friendlyName: "Height",
          type: "enum",
          defaultValue: "Full",
          helperText: "Define the size of the certificate icon within the list.",
          enum: ["Full", "Medium", "Small"]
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
          defaultValue: "payment icon",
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
var import_sdk2 = require("@builder.io/sdk");
var import_image11 = __toESM(require("next/image"), 1);
var import_react11 = require("react");

// src/components/Header/CategoriesSection.tsx
var import_lucide_react4 = require("lucide-react");
var import_jsx_runtime16 = require("react/jsx-runtime");
var CategoriesSection = ({
  categories,
  selectedCategory,
  setSelectedCategory
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("ul", { className: "flex list-none flex-col gap-[5px] p-0 lg:hidden", children: categories?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
      "li",
      {
        className: "flex w-full items-center justify-between border-b border-grey-new-200 pb-4 pt-6",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
            "p",
            {
              role: "button",
              tabIndex: 0,
              onClick: () => setSelectedCategory(c.name),
              onKeyDown: (e) => {
                if (e.key === "Enter") setSelectedCategory(c.name);
              },
              className: "text-base leading-heading3 text-pure-black tracking-heading1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 cursor-pointer",
              children: c.name
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_lucide_react4.ArrowRight, { size: 14 }) })
        ]
      },
      c.name
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("ul", { className: "hidden p-0 list-none lg:flex lg:gap-6 xl:gap-8", children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      "li",
      {
        className: "leading-heading3 text-pure-black tracking-heading1",
        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
          "span",
          {
            role: "button",
            tabIndex: 0,
            onClick: () => setSelectedCategory(category.name),
            onKeyDown: (e) => {
              if (e.key === "Enter") setSelectedCategory(category.name);
            },
            onMouseOver: () => {
              setSelectedCategory(category?.name);
              addOverflowClass();
            },
            className: cn(
              "whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600",
              selectedCategory === category.name ? "text-red-600" : ""
            ),
            children: category?.name
          }
        )
      },
      category.name
    )) })
  ] });
};
var CategoriesSection_default = CategoriesSection;

// src/components/Header/CategoryPage.tsx
var import_lucide_react5 = require("lucide-react");
var import_image5 = __toESM(require("next/image"), 1);
var import_jsx_runtime17 = require("react/jsx-runtime");
var COLUMN_MAX_COUNT = 6;
var CategoryPage = ({
  selectedCategory,
  conditionsAssociateWithCategory,
  blogContent
}) => {
  const subcategories = conditionsAssociateWithCategory?.[selectedCategory] || [];
  const isGeneralCategory = selectedCategory?.toLowerCase()?.includes("general");
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    "div",
    {
      className: cn(
        "absolute inset-x-6 top-full hidden duration-300 max-w-full rounded-b-2.5xl bg-white px-10 py-8 lg:block",
        selectedCategory ? "h-auto max-h-screen opacity-100 z-50" : "max-h-0 h-0 py-0 opacity-0 -z-30"
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "lg::grid-cols-2 block max-w-full gap-5 lg:grid lg:grid-cols-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "hidden lg:block", children: selectedCategory && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { className: "mb-3 text-lg font-normal leading-[25.2px] text-font-quarter tracking-heading4", children: selectedCategory || "Category" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("ul", { className: "space-y-0.5 pl-0 text-grey-old-700", children: subcategories.length > 0 ? (isGeneralCategory ? subcategories.slice(
            0,
            Math.ceil(subcategories.length / 2)
          ) : subcategories).map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("li", { className: " list-none py-[6.5px]", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            LinkComponent,
            {
              href: `${getAUTreatmentUrl(item?.url)}`,
              onClick: () => removeOverflowClass(),
              className: "hover:text-red-600 text-pure-black text-base leading-heading3 tracking-heading1",
              children: item?.name
            }
          ) }, index)) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("li", { className: "list-none text-grey-old-500", children: "No conditions available." }) })
        ] }) }),
        isGeneralCategory && subcategories.length > COLUMN_MAX_COUNT && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "hidden lg:block", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { className: "invisible mb-3 text-lg font-normal leading-[25.2px] text-font-quarter", children: selectedCategory || "Category" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("ul", { className: "space-y-0.5 pl-0 text-grey-old-700", children: subcategories?.length > 0 && subcategories.slice(Math.ceil(subcategories.length / 2)).map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "li",
            {
              className: "cursor-pointer list-none py-[6.5px] text-base leading-heading3 text-pure-black hover:text-red-600 tracking-heading1",
              children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                LinkComponent,
                {
                  href: `${getAUTreatmentUrl(item?.url)}`,
                  onClick: () => removeOverflowClass(),
                  className: "hover:text-red-600 text-pure-black text-base leading-heading3 tracking-heading1",
                  children: item?.name
                }
              )
            },
            index
          )) })
        ] }),
        !isGeneralCategory && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "hidden lg:block" }),
        blogContent && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "hidden w-fit flex-col gap-8 rounded-[30px] bg-grey-50 px-6 pb-6 pt-8 lg:flex", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-2xl font-normal leading-[30px] text-pure-black", children: blogContent?.title }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "flex items-center gap-3 text-lg leading-[25.2px] text-pure-black", children: [
              blogContent?.estimatedReadingTime,
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                LinkComponent,
                {
                  href: !blogContent?.uri?.startsWith("/") ? `/${blogContent?.uri}` : blogContent?.uri || "#",
                  children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "flex h-8 w-10 items-center justify-center rounded-[32px] bg-blue-200", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_lucide_react5.ArrowRight, { size: 12 }) })
                }
              )
            ] })
          ] }),
          blogContent?.image && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            import_image5.default,
            {
              src: blogContent.image,
              alt: blogContent.title || "blog image",
              className: "h-[212px] w-[312px] rounded-2.5xl object-cover",
              width: 312,
              height: 212,
              priority: true
            }
          )
        ] })
      ] })
    }
  );
};
var CategoryPage_default = CategoryPage;

// src/components/Header/logo.tsx
var import_image6 = __toESM(require("next/image"), 1);
var import_jsx_runtime18 = require("react/jsx-runtime");
var Logo = ({ src, height, width }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "block flex-col max-md:ml-0 lg:flex", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(LinkComponent, { href: "/", onClick: () => removeOverflowClass(), className: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600", children: src && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
    import_image6.default,
    {
      src,
      alt: "Simple Online Doctor Logo",
      className: "mb-auto box-border shrink-0 overflow-hidden w-fit h-8 lg:w-[106px] object-fill lg:h-[40px]",
      height,
      width,
      priority: true
    }
  ) }) });
};
var logo_default = Logo;

// src/components/Header/MobileSidebar.tsx
var import_lucide_react6 = require("lucide-react");
var import_react6 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
var listHeadingClassName = "py-2 pr-2 text-xs-plus leading-[22.1px] text-font-quarter tracking-heading1";
var listItemClassName = "border-grey-new-200 flex w-full items-center justify-between border-b";
var MobileSidebar = ({
  isSidebarOpen,
  logoUrl,
  categories,
  conditionsAssociateWithCategory,
  setOpen
}) => {
  const [selectedCategory, setSelectedCategory] = (0, import_react6.useState)("");
  const conditions = conditionsAssociateWithCategory?.[selectedCategory] || [];
  const handleBack = () => {
    if (selectedCategory) {
      removeOverflowClass();
      setSelectedCategory("");
    }
  };
  const handleClose = () => {
    setOpen(false);
    setSelectedCategory("");
    removeOverflowClass();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
    "div",
    {
      className: cn(
        "fixed inset-0 z-50 flex h-dvh -translate-x-full flex-col overflow-y-auto bg-grey-200 px-4 py-6 transition-all duration-300",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "mt-[22px] flex w-full justify-between px-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(logo_default, { src: logoUrl || "", height: 24, width: 192 }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_lucide_react6.X, { onClick: handleClose })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          "div",
          {
            className: cn(
              "grow overflow-auto px-2",
              !selectedCategory ? "mt-[52px]" : "mt-[28px]"
            ),
            children: selectedCategory ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "flex flex-col gap-6", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("ul", { className: "flex list-none flex-col p-0 lg:hidden", children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: listHeadingClassName, children: selectedCategory }),
              conditions.map((sc) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                LinkComponent,
                {
                  href: getAUTreatmentUrl(sc?.url),
                  onClick: () => removeOverflowClass(),
                  className: "border-grey-new-200 w-full border-b pb-4 pt-6",
                  children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("li", { className: "flex items-center justify-between text-base tracking-heading1 leading-[20.8px] text-pure-black", children: [
                    sc?.name,
                    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "flex h-6 w-[34px] items-center justify-center rounded-[32px] bg-blue-200", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_lucide_react6.ArrowRight, { size: 14 }) })
                  ] })
                },
                sc?.url
              )),
              !conditions?.length && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                "li",
                {
                  className: cn(
                    listItemClassName,
                    "pb-4 pt-6 text-base leading-[20.8px] text-pure-black"
                  ),
                  children: "No Conditions available."
                }
              )
            ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
              CategoriesSection_default,
              {
                categories,
                selectedCategory,
                setSelectedCategory
              }
            )
          }
        ),
        selectedCategory && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { onClick: handleBack, className: "", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
          "button",
          {
            type: "button",
            className: "flex w-full items-center justify-end gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_lucide_react6.ChevronLeft, { size: 20, className: "mt-1 text-dark-700" }),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "leading-[1.7] text-dark-700 underline tracking-heading1", children: "Back" })
            ]
          }
        ) })
      ]
    }
  );
};
var MobileSidebar_default = MobileSidebar;

// src/components/Header/NavItems.tsx
var import_lucide_react9 = require("lucide-react");
var import_image10 = __toESM(require("next/image"), 1);
var import_react9 = require("react");

// src/components/ui/dropdown-menu.tsx
var DropdownMenuPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"), 1);
var import_lucide_react7 = require("lucide-react");
var React5 = __toESM(require("react"), 1);
var import_jsx_runtime20 = require("react/jsx-runtime");
var DropdownMenu = DropdownMenuPrimitive.Root;
var DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
var DropdownMenuSubTrigger = React5.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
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
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react7.ChevronRight, { className: "ml-auto" })
    ]
  }
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;
var DropdownMenuSubContent = React5.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
var DropdownMenuContent = React5.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
var DropdownMenuItem = React5.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
var DropdownMenuCheckboxItem = React5.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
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
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react7.Check, { className: "h-4 w-4" }) }) }),
      children
    ]
  }
));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;
var DropdownMenuRadioItem = React5.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
  DropdownMenuPrimitive.RadioItem,
  {
    ref,
    className: cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react7.Circle, { className: "h-2 w-2 fill-current" }) }) }),
      children
    ]
  }
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;
var DropdownMenuLabel = React5.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
var DropdownMenuSeparator = React5.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(DropdownMenu, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "flex cursor-pointer", children: title }) }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DropdownMenuContent, { className: `${width}`, children })
  ] });
};

// src/components/Header/Basket.tsx
var import_image8 = __toESM(require("next/image"), 1);
var import_link3 = __toESM(require("next/link"), 1);
var import_react7 = require("react");

// src/components/Header/BasketListing.tsx
var import_image7 = __toESM(require("next/image"), 1);
var import_navigation3 = require("next/navigation");

// src/components/ui/button.tsx
var import_react_slot = require("@radix-ui/react-slot");
var import_class_variance_authority2 = require("class-variance-authority");
var React6 = __toESM(require("react"), 1);
var import_jsx_runtime21 = require("react/jsx-runtime");
var buttonVariants = (0, import_class_variance_authority2.cva)(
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
var Button = React6.forwardRef(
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
    const Comp = asChild ? import_react_slot.Slot : "button";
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
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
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
        children: loading ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
            "svg",
            {
              xmlns: "http://www.w3.org/2000/svg",
              width: "14",
              height: "14",
              viewBox: "0 0 14 14",
              fill: "none",
              stroke: "currentColor",
              className: "animate-spin",
              children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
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
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "text-current", children: "Loading" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
          props.children,
          IconRight && !loading && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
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

// src/components/Header/BasketListing.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
var BasketListing = ({
  basketData,
  isSidebarOpen,
  viewBasketRoute,
  cartLogo
}) => {
  const router = (0, import_navigation3.useRouter)();
  const handleOnBasketClick = () => {
    router.push(`${window.location.origin}/${viewBasketRoute ?? "/basket"}`);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "relative box-border h-auto shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    DropdownMenuComponent,
    {
      title: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
        "button",
        {
          className: `relative flex cursor-pointer flex-col items-center lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-old-900" : ""}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
              import_image7.default,
              {
                width: 24,
                height: 24,
                src: cartLogo || "",
                alt: "Cart icon",
                className: "size-[19px]",
                priority: true
              }
            ),
            !!basketData?.checkoutItems?.length && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "absolute -right-1 -top-1 rounded-full bg-red-600 size-3 flex justify-center items-center text-[6.86px] leading-[0.84] tracking-heading2 text-white border-[1.03px] border-white", children: basketData.checkoutItems.length })
          ]
        }
      ),
      width: "w-auto",
      children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "w-80 rounded-lg p-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("h2", { className: "mb-4 text-lg font-semibold", children: [
          "Items (",
          basketData?.checkoutItems?.length,
          ")"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "space-y-4", children: basketData?.checkoutItems?.map((checkoutItem) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
          "div",
          {
            className: "flex items-center space-x-4 rounded-lg border p-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "flex size-16 items-center justify-center rounded-lg bg-pure-tertiary", children: checkoutItem?.variant?.product?.media?.[0]?.url && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                import_image7.default,
                {
                  src: checkoutItem?.variant?.product?.media?.[0]?.url || "",
                  alt: checkoutItem?.variant?.product?.media?.[0]?.alt ?? checkoutItem?.variant?.product?.name,
                  className: "size-full object-contain",
                  width: 80,
                  height: 80,
                  priority: true
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "flex-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h3", { className: "text-sm font-medium", children: checkoutItem?.variant?.product?.name }),
                /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("p", { className: "text-xs text-grey-500", children: [
                  checkoutItem?.variant?.qty,
                  " ",
                  checkoutItem?.variant?.qtyMeasurementUnit,
                  " ",
                  isNaN(checkoutItem?.variant?.packSize) ? `(${checkoutItem?.variant?.packSize})` : ""
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "flex gap-1.5", children: [
                  checkoutItem?.undiscountedTotalPrice?.net?.amount > checkoutItem?.totalPrice?.net?.amount && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "text-xs-plus font-semibold line-through !text-button-disabled-text", children: formatCurrency(
                    checkoutItem?.undiscountedTotalPrice?.net?.amount,
                    checkoutItem?.undiscountedTotalPrice?.net?.currency
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "text-xs-plus font-semibold", children: formatCurrency(
                    checkoutItem?.totalPrice?.net?.amount,
                    checkoutItem?.totalPrice?.net?.currency
                  ) })
                ] })
              ] })
            ]
          },
          checkoutItem?.id
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "mt-6", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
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
var import_client3 = require("@apollo/client");
var Apollo = __toESM(require("@apollo/client"), 1);
var CategoriesDocument = import_client3.gql`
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
var CheckoutsDocument = import_client3.gql`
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
              net {
                amount
                currency
              }
            }
            totalPrice {
              net {
                amount
                currency
              }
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
var CustomCheckoutDocument = import_client3.gql`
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
        net {
          amount
          currency
        }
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
var ProductSearchDocument = import_client3.gql`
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

// src/components/Header/Basket.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
var Basket = ({
  setBasketData,
  basketData,
  isSidebarOpen,
  viewBasketRoute,
  cartLogo
}) => {
  (0, import_react7.useEffect)(() => {
    const getBasketData = async () => {
      try {
        const [token, basketId] = await Promise.all([
          handleGetCookie("token"),
          handleGetCookie("basket_id")
        ]);
        if (token?.value) {
          const { data } = await apollo_client_default.query({
            variables: { first: 10 },
            query: CheckoutsDocument,
            context: {
              headers: {
                Authorization: `Bearer ${token.value}`
              }
            },
            fetchPolicy: "no-cache"
          });
          const newBasketId = data?.customMe?.checkouts?.edges?.[0]?.node?.id;
          if (newBasketId) {
            await handleSetCookie({ name: "basket_id", value: newBasketId });
          } else {
            await handleSetCookie({ name: "basket_id", value: "" });
          }
          setBasketData(getFormattedBasketForLoggedIn(data));
        } else if (basketId?.value) {
          const { data } = await apollo_client_default.query({
            variables: { checkoutId: basketId.value },
            query: CustomCheckoutDocument,
            fetchPolicy: "no-cache"
          });
          const basket_id = data?.customCheckout?.id;
          if (!basket_id) {
            await handleSetCookie({ name: "basket_id", value: "" });
          } else {
            const assessmentSubmissionId = data?.customCheckout?.lines?.[0]?.assessmentSubmissionId;
            await handleSetCookie({
              name: "assessment_id",
              value: assessmentSubmissionId
            });
          }
          setBasketData(getFormattedBasketForNotLoggedIn(data));
        } else {
          setBasketData(null);
        }
      } catch {
        handleSetCookie({ name: "basket_id", value: "" });
        setBasketData(null);
      }
    };
    getBasketData();
  }, [setBasketData]);
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "relative box-border h-auto shrink-0", children: [
    !basketData?.checkoutItems?.length && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      import_link3.default,
      {
        prefetch: false,
        href: viewBasketRoute ?? "/basket",
        className: `flex cursor-pointer flex-col items-center lg:flex-row focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${isSidebarOpen ? "text-white lg:text-grey-old-900" : ""}`,
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          import_image8.default,
          {
            width: 24,
            height: 24,
            src: cartLogo || "",
            alt: "Cart icon",
            className: "size-[19px]",
            priority: true
          }
        )
      }
    ),
    Boolean(basketData?.checkoutItems?.length) && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      BasketListing_default,
      {
        basketData,
        isSidebarOpen,
        viewBasketRoute,
        cartLogo
      }
    )
  ] });
};
var Basket_default = Basket;

// src/components/Header/MobileAccountSidebar.tsx
var import_lucide_react8 = require("lucide-react");
var import_image9 = __toESM(require("next/image"), 1);
var import_react8 = require("react");
var import_jsx_runtime24 = require("react/jsx-runtime");
var MobileAccountSidebar = ({
  myAccountMenu,
  userLogo
}) => {
  const [isOpen, setIsOpen] = (0, import_react8.useState)(false);
  const [isNotLoggedIn, setIsNotLoggedIn] = (0, import_react8.useState)(true);
  const { user, logout } = useAuth();
  (0, import_react8.useEffect)(() => {
    setIsNotLoggedIn(isEmpty(user));
  }, [user]);
  const handleLogout = () => {
    setIsOpen(false);
    logout();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
    isNotLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(LinkComponent, { href: "/login", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
      import_image9.default,
      {
        width: 24,
        height: 24,
        src: userLogo || "",
        alt: "user icon",
        className: "!h-[20px] !w-[17px] aspect-[0.85]",
        priority: true
      }
    ) }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { type: "button", onClick: () => setIsOpen(true), children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
      import_image9.default,
      {
        width: 24,
        height: 24,
        src: userLogo || "",
        alt: "user icon",
        className: "h-[19px] w-[16.39px]",
        priority: true
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
      "div",
      {
        className: cn(
          "fixed inset-0 z-50 flex h-dvh -translate-x-full flex-col items-start bg-white p-6 transition-all duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "w-full grow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "mb-[19.5px] mt-[23.5px] flex w-full justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "text-xl font-normal leading-[25px] text-pure-black", children: "My Account" }),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react8.X, { size: 24, onClick: () => setIsOpen(false) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("ul", { className: "flex list-none flex-col p-0", children: myAccountMenu?.map((option) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
              "li",
              {
                className: "flex items-center gap-2 border-b py-6",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                    import_image9.default,
                    {
                      src: option.icon || "",
                      alt: "icon",
                      width: 20,
                      height: 20,
                      priority: true
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(LinkComponent, { href: option.url, children: option.label })
                ]
              },
              option.label
            )) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
            "button",
            {
              onClick: handleLogout,
              type: "button",
              className: "mb-2 flex w-full gap-2 border-t border-grey-200 pb-2 pt-6 text-base font-normal leading-heading3 text-font-tertiary",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react8.LogOut, {}),
                "Log out"
              ]
            }
          )
        ]
      }
    )
  ] });
};
var MobileAccountSidebar_default = MobileAccountSidebar;

// src/components/Header/NavItems.tsx
var import_jsx_runtime25 = require("react/jsx-runtime");
var NavItems = ({
  isSidebarOpen,
  myAccountMenu,
  isForMobileView,
  setSelectedCategory,
  loginRoute = "/login",
  viewBasketRoute = "/basket",
  cartLogo,
  userLogo,
  countryLogo
}) => {
  const [isNotLoggedIn, setIsNotLoggedIn] = (0, import_react9.useState)(true);
  const [basketData, setBasketData] = (0, import_react9.useState)(null);
  const { user, logout } = useAuth();
  (0, import_react9.useEffect)(() => {
    setIsNotLoggedIn(isEmpty(user));
  }, [user]);
  const handleLogout = (0, import_react9.useCallback)(() => {
    logout();
  }, [logout]);
  if (isForMobileView) {
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex mr-[13px] lg:mr-0 items-center gap-5 lg:hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        MobileAccountSidebar_default,
        {
          myAccountMenu,
          userLogo
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        Basket_default,
        {
          basketData,
          setBasketData,
          isSidebarOpen,
          viewBasketRoute,
          cartLogo
        }
      )
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_jsx_runtime25.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
    "div",
    {
      className: "hidden lg:flex gap-6 max-md:ml-0 max-md:w-full sm:items-center",
      onMouseEnter: () => {
        setSelectedCategory("");
        removeOverflowClass();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          "div",
          {
            tabIndex: 0,
            className: "hidden lg:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-full",
            children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              import_image10.default,
              {
                src: countryLogo || "",
                alt: "Country logo",
                className: "box-border aspect-square size-[19px] min-h-5 min-w-5 shrink-0 overflow-hidden object-cover",
                height: 16.39,
                width: 19,
                priority: true
              }
            )
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "relative box-border h-auto shrink-0", children: isNotLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          LinkComponent,
          {
            href: loginRoute,
            className: `flex cursor-pointer flex-col items-center lg:flex-row ${isSidebarOpen ? "text-white lg:text-grey-old-900" : ""} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600`,
            children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              import_image10.default,
              {
                width: 17,
                height: 19,
                src: userLogo || "",
                alt: "user icon",
                priority: true
              }
            )
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          DropdownMenuComponent,
          {
            title: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
              "button",
              {
                className: cn(
                  "hidden cursor-pointer h-[19px] flex-col items-center gap-1.5 sm:rounded-full lg:flex lg:flex-row",
                  isSidebarOpen ? "gap-2 text-white lg:text-grey-old-900" : ""
                ),
                children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                  import_image10.default,
                  {
                    width: 24,
                    height: 24,
                    src: userLogo || "",
                    alt: "user icon",
                    className: "h-[19px] w-[16.39px]",
                    priority: true
                  }
                )
              }
            ),
            width: "w-56",
            children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "hidden rounded-lg lg:block", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("ul", { className: "space-y-2 border-0 pl-0", children: [
              myAccountMenu?.map(
                ({ icon, label, url, showBadge, showDivider, badgeNumber }, index) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-old-100", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(LinkComponent, { href: url ?? "", className: "flex space-x-2", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                        import_image10.default,
                        {
                          src: icon || "",
                          alt: label,
                          width: 24,
                          height: 24,
                          priority: true
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "text-grey-old-700", children: label })
                    ] }) }),
                    showBadge && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "ml-auto flex h-6 items-center rounded-full bg-error-old-600 px-2 text-xs font-medium text-white", children: badgeNumber })
                  ] }),
                  showDivider && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("hr", { className: "h-px bg-grey-old-200" })
                ] }, `${label}_${index}`)
              ),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                "li",
                {
                  className: "flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-grey-old-100",
                  onClick: handleLogout,
                  children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_lucide_react9.LogOut, { className: "text-grey-old-600" }),
                    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "text-grey-old-700", children: "Log out" })
                  ] })
                }
              )
            ] }, "nav-items") })
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "relative box-border h-auto shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          Basket_default,
          {
            basketData,
            setBasketData,
            isSidebarOpen,
            viewBasketRoute,
            cartLogo
          }
        ) })
      ]
    }
  ) });
};
var NavItems_default = NavItems;

// src/components/Header/SearchModal.tsx
var import_sdk = require("@builder.io/sdk");
var import_lodash = require("lodash");
var import_lucide_react12 = require("lucide-react");
var import_navigation4 = require("next/navigation");
var import_react10 = require("react");

// src/components/ui/dialog.tsx
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"), 1);
var import_lucide_react10 = require("lucide-react");
var React8 = __toESM(require("react"), 1);
var import_jsx_runtime26 = require("react/jsx-runtime");
var Dialog = DialogPrimitive.Root;
var DialogPortal = DialogPrimitive.Portal;
var DialogOverlay = React8.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
  DialogPrimitive.Overlay,
  {
    ref,
    className: cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props
  }
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;
var DialogContent = React8.forwardRef(
  ({
    className,
    closeButton = false,
    children,
    overlayHidden = false,
    ...props
  }, ref) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DialogPortal, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DialogOverlay, { className: cn(overlayHidden ? "hidden" : "") }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
      DialogPrimitive.Content,
      {
        ref,
        className: cn(
          "fixed left-1/2 z-50 grid h-[396px] w-full max-w-lg -translate-x-1/2 transform bg-background shadow-lg duration-200 sm:h-fit",
          // Bottom on mobile, centered on desktop
          overlayHidden ? "p-0" : "",
          "bottom-0 sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:transform sm:rounded-lg",
          className
        ),
        ...props,
        children: [
          children,
          !closeButton ? null : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DialogPrimitive.Close, { className: "absolute right-2 top-2 flex size-9 items-center justify-center rounded-full transition-opacity focus:outline-none disabled:pointer-events-none md:right-4 md:top-4 md:size-8 focus:md:ring-2 focus:md:ring-offset-2 lg:right-4 lg:top-4 lg:size-10 hover:lg:bg-black/20", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
              import_lucide_react10.X,
              {
                className: "size-6 md:size-6 lg:size-7",
                color: "rgba(255, 255, 255, 1)"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] })
);
DialogContent.displayName = DialogPrimitive.Content.displayName;
var DialogHeader = ({
  className,
  ...props
}) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
  "div",
  {
    className: cn("flex gap-y-1 text-center sm:text-left", className),
    ...props
  }
);
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({
  className,
  ...props
}) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
  "div",
  {
    className: cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    ),
    ...props
  }
);
DialogFooter.displayName = "DialogFooter";
var DialogTitle = React8.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
  DialogPrimitive.Title,
  {
    ref,
    className: cn(
      "text-lg font-semibold leading-none tracking-tight",
      className
    ),
    ...props
  }
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;
var DialogDescription = React8.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
  DialogPrimitive.Description,
  {
    ref,
    className: cn("mb-0 text-sm text-muted-foreground sm:mb-3", className),
    ...props
  }
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

// src/components/ui/input.tsx
var import_class_variance_authority4 = require("class-variance-authority");
var import_lucide_react11 = require("lucide-react");
var Icons = __toESM(require("lucide-react"), 1);
var React10 = __toESM(require("react"), 1);

// src/components/ui/label.tsx
var LabelPrimitive = __toESM(require("@radix-ui/react-label"), 1);
var import_class_variance_authority3 = require("class-variance-authority");
var React9 = __toESM(require("react"), 1);
var import_jsx_runtime27 = require("react/jsx-runtime");
var labelVariants = (0, import_class_variance_authority3.cva)(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
var Label2 = React9.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
  LabelPrimitive.Root,
  {
    ref,
    className: cn(labelVariants(), className),
    ...props
  }
));
Label2.displayName = LabelPrimitive.Root.displayName;

// src/components/ui/input.tsx
var import_jsx_runtime28 = require("react/jsx-runtime");
var inputVariants = (0, import_class_variance_authority4.cva)(
  "flex w-full gap-4 rounded-lg border bg-white text-base text-grey-old-900 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-old-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:border-grey-old-50 disabled:bg-grey-50 disabled:text-button-disabled-text disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-grey-300 hover:border-grey-400 focus-visible:border-red-600 focus-visible:shadow-[0px_0px_0px_4px_rgb(255,236,232,1)] focus-visible:ring-red-600",
        destructive: "border-error-600 hover:border-error-old-700 focus-visible:border-error-600 focus-visible:shadow-[0px_0px_0px_4px_rgba(254,228,226,1)] focus-visible:ring-error-old-600"
      },
      size: {
        default: "h-14 px-4 py-2",
        small: "h-12 px-4 py-2"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Input = React10.forwardRef(
  ({
    className,
    description,
    fieldDescription,
    iconLeft,
    iconRight,
    label,
    id,
    size,
    type,
    variant,
    error,
    onBlur,
    onChange,
    showError = true,
    wrapperClassName,
    helperText,
    hideCheckmark = false,
    ...props
  }, ref) => {
    const [passwordVisible, setPasswordVisible] = React10.useState(false);
    const [isBlur, setIsBlur] = React10.useState(false);
    const fieldValidated = !Boolean(error) && Boolean(props.value) && isBlur && type !== "password" && type !== "search" && !hideCheckmark;
    const hasFieldDescription = fieldDescription !== "" && fieldDescription ? true : false;
    const handleVisibilityChange = () => {
      setPasswordVisible(!passwordVisible);
    };
    let IconLeft;
    if (iconLeft) {
      IconLeft = Icons[iconLeft];
    }
    let IconRight;
    if (iconRight) {
      IconRight = Icons[iconRight];
    }
    variant = Boolean(error) ? "destructive" : variant;
    const handleBlur = (e) => {
      if (onBlur) {
        onBlur(e);
      }
      setIsBlur(true);
    };
    const handleChange = (e) => {
      if (onChange) {
        onChange(e);
      }
      setIsBlur(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
      "div",
      {
        className: cn(
          "flex w-full flex-col",
          Boolean(label) ? "gap-2" : "",
          wrapperClassName
        ),
        children: [
          (label || description) && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
            label && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              Label2,
              {
                htmlFor: id,
                className: cn(
                  "text-pure-black",
                  size === "small" ? "text-sm leading-sm" : "md:loading-base text-sm leading-sm md:text-base"
                ),
                children: label
              }
            ),
            description && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "text-sm leading-sm text-grey-old-500", children: description })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "relative", children: [
            iconLeft && IconLeft !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              IconLeft,
              {
                color: "#98A2B3",
                className: cn(
                  "absolute size-5",
                  getInputSpacing({
                    type,
                    fieldDescription: hasFieldDescription,
                    fieldValidated,
                    IconRight,
                    IconLeft
                  }).iconLeftClass
                )
              }
            ) : null,
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "input",
              {
                type: type === "password" ? passwordVisible ? "text" : "password" : void 0,
                id,
                className: cn(
                  inputVariants({ variant, size, className }),
                  getInputSpacing({
                    type,
                    fieldDescription: hasFieldDescription,
                    fieldValidated,
                    IconRight,
                    IconLeft
                  }).iconRightInputClass,
                  getInputSpacing({
                    type,
                    fieldDescription: hasFieldDescription,
                    fieldValidated,
                    IconRight,
                    IconLeft
                  }).iconLeftInputClass
                ),
                onChange: handleChange,
                onBlur: handleBlur,
                ref,
                ...props
              }
            ),
            helperText && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "text-sm leading-sm text-grey-old-500", children: helperText }),
            iconRight && IconRight !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              IconRight,
              {
                color: "#98A2B3",
                className: cn(
                  "absolute size-5",
                  getInputSpacing({
                    type,
                    fieldDescription: hasFieldDescription,
                    fieldValidated,
                    IconRight,
                    IconLeft
                  }).iconRightClass
                )
              }
            ) : null,
            fieldValidated ? (
              // TODO: change background color
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "absolute right-4 top-[1.10rem] flex size-5 items-center justify-center rounded-full bg-red-500", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_lucide_react11.Check, { className: "size-3 text-white" }) })
            ) : null,
            type === "password" ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "button",
              {
                className: cn(
                  "absolute",
                  getInputSpacing({
                    type,
                    fieldDescription: hasFieldDescription,
                    fieldValidated,
                    IconRight,
                    IconLeft
                  }).passwordClass
                ),
                onClick: handleVisibilityChange,
                type: "button",
                children: passwordVisible ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_lucide_react11.EyeOff, { color: "#667085", className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_lucide_react11.Eye, { color: "#667085", className: "size-5" })
              }
            ) : null,
            hasFieldDescription ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "button",
              {
                className: cn(
                  "absolute right-4 top-[1.30rem]",
                  getInputSpacing({
                    type,
                    fieldDescription: hasFieldDescription,
                    fieldValidated,
                    IconRight,
                    IconLeft
                  }).fieldDescriptionClass
                ),
                type: "button",
                children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Icons.HelpCircle, { color: "#98A2B3", className: "size-4" })
              }
            ) : null,
            Boolean(error) && showError && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "mt-2 text-sm leading-sm text-error-old-600", children: error })
          ] })
        ]
      }
    );
  }
);
Input.displayName = "Input";

// src/components/Header/SearchModal.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
import_sdk.builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY);
var SearchModal = ({
  topSearchTitle,
  topSearches,
  setSelectedCategory
}) => {
  const router = (0, import_navigation4.useRouter)();
  const pathname = (0, import_navigation4.usePathname)();
  const [open, setOpen] = (0, import_react10.useState)(false);
  const [searchValue, setSearchValue] = (0, import_react10.useState)("");
  const [debouncedSearchValue, setDebouncedSearchValue] = (0, import_react10.useState)("");
  const [autoSuggestData, setAutoSuggestData] = (0, import_react10.useState)([]);
  const [autoSuggestLoading, setAutoSuggestLoading] = (0, import_react10.useState)(false);
  const debouncedFunction = (0, import_react10.useMemo)(
    () => (0, import_lodash.debounce)(setDebouncedSearchValue, 700),
    []
  );
  const handleSearchDebounced = (0, import_react10.useCallback)(
    (value) => {
      if (value.length > 2 || !value?.length) {
        debouncedFunction(value);
      }
    },
    [debouncedFunction]
  );
  const handleInputChange = (event) => {
    const value = event.target.value;
    setSearchValue(value);
    handleSearchDebounced(value);
  };
  (0, import_react10.useEffect)(() => {
    const fetchSuggestions = async () => {
      if (!debouncedSearchValue) {
        setAutoSuggestData([]);
        return;
      }
      setAutoSuggestLoading(true);
      const formattedSearchStr = debouncedSearchValue.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
      try {
        const modelName = "url-mapping-model-pim";
        const builderResults = await import_sdk.builder.getAll(modelName, {
          enrich: true,
          limit: 30,
          cache: false,
          query: {
            published: "published",
            data: {
              type: "condition",
              env: process.env.NEXT_PUBLIC_NODE_ENV?.toUpperCase(),
              name: { $regex: formattedSearchStr, $options: "i" }
            }
          }
        });
        const mapped = builderResults.map((item) => ({
          text: item.data?.name ?? "",
          url: item.data?.url?.trim() ?? ""
        }));
        setAutoSuggestData(mapped);
      } catch {
        return null;
      } finally {
        setAutoSuggestLoading(false);
      }
    };
    fetchSuggestions();
  }, [debouncedSearchValue]);
  (0, import_react10.useEffect)(() => {
    if (!open) {
      setSearchValue("");
      handleSearchDebounced("");
    }
  }, [open]);
  (0, import_react10.useEffect)(() => {
    return () => {
      debouncedFunction.cancel();
    };
  }, [debouncedFunction]);
  const handleKeyDown = (0, import_react10.useCallback)(
    (e) => {
      if (e.key === "Enter" && !isEmpty(searchValue)) {
        const url = `/browse/q-${encodeURIComponent(
          searchValue?.toLocaleLowerCase()?.replaceAll(" ", "-")
        )}/`;
        router.push(`${window.location.origin}/${url}`);
        if (pathname === url) {
          setOpen(false);
        }
      }
    },
    [searchValue, router, pathname]
  );
  const isNoResults = isEmpty(autoSuggestData) && // TODO: commented code as part of this FC-1230 ticket
  // !productSearchDataLoading &&
  !autoSuggestLoading && // TODO: commented code as part of this FC-1230 ticket
  // isEmpty(productSearchData?.productSearch?.edges) &&
  !isEmpty(debouncedSearchValue);
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
      Button,
      {
        onClick: () => {
          setSelectedCategory("");
          removeOverflowClass();
          setOpen(true);
        },
        className: "w-full lg:mr-4 justify-start rounded-[160px] border-[1.5px] border-button-tertiary-stroke bg-button-search py-[13px] pl-4 pr-[18px] text-xs-plus font-normal leading-[22.1px] text-button-search-text hover:bg-button-search lg:w-fit hover:border-red-600",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_lucide_react12.Search, { className: "mr-[5px]" }),
          "Search"
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(Dialog, { open, onOpenChange: (val) => setOpen(val), children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(DialogTitle, { className: "sr-only", children: "Search" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        DialogContent,
        {
          className: "max-w-screen max-lg:!h-dvh max-lg:!max-h-dvh translate-x-0 translate-y-0 overflow-auto max-lg:inset-0 max-lg:w-screen lg:top-[64px] lg:max-h-[70dvh] lg:translate-y-0 lg:rounded-[32px] lg:max-w-[743px] !bottom-auto !h-auto",
          onInteractOutside: () => {
            setOpen(false);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "flex flex-col p-0 lg:p-5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "relative mb-4 max-lg:m-4 lg:mb-6 lg:p-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "absolute left-4 top-1/2 z-30 size-6 -translate-y-1/2 text-pure-black lg:size-6", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
                import_lucide_react12.ArrowLeft,
                {
                  strokeWidth: 1.3,
                  className: "cursor-pointer",
                  size: 24,
                  onClick: () => setOpen(false)
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
                Input,
                {
                  placeholder: "Search",
                  hideCheckmark: true,
                  value: searchValue,
                  onChange: handleInputChange,
                  onKeyDown: handleKeyDown,
                  className: "h-12 rounded-full bg-grey-old-100 pl-12 placeholder:text-base placeholder:text-grey-old-500 lg:pl-12"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("hr", { className: "mb-10 block h-0.5 bg-pure-black/10 lg:hidden" }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "px-4 lg:px-0", children: [
              isEmpty(autoSuggestData) && // TODO: commented code as part of this FC-1230 ticket
              // isEmpty(productSearchData?.productSearch?.edges) &&
              (!isNoResults ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "mb-2 flex flex-col gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "text-base text-pure-black leading-[1.6] tracking-heading2 lg:leading-[1.7] lg:tracking-heading1", children: topSearchTitle }),
                /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "flex flex-wrap gap-2", children: topSearches?.map((data) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
                  LinkComponent,
                  {
                    className: "flex cursor-pointer items-center gap-1 rounded-[100px] border border-[#E8DFD7] px-4 py-[6.5px] text-[15px] font-normal leading-sm text-pure-black",
                    href: data.url,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_lucide_react12.Search, { className: "inline-block size-4" }),
                      data.label
                    ]
                  },
                  data.label + data.url
                )) })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("p", { className: "mb-4 mt-2 text-sm font-normal", children: [
                'No results for "',
                debouncedSearchValue,
                '"'
              ] })),
              !isEmpty(autoSuggestData) && /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "flex flex-col", children: [
                /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "py-[9px] text-xs-plus font-normal leading-[22.1px] text-pure-black opacity-70", children: "Suggested searches" }),
                autoSuggestData?.map((data, index) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
                  LinkComponent,
                  {
                    href: !data?.url?.startsWith("/") ? `/${data?.url}` : data?.url,
                    onClick: () => {
                      if (pathname.includes(data?.url)) {
                        setOpen(false);
                      }
                    },
                    className: "py-[6.5px] text-base font-normal leading-[1.7] text-pure-black tracking-heading1",
                    children: data?.text || "No suggestion text available"
                  },
                  `${data?.text}_${index}`
                ))
              ] })
            ] })
          ] })
        }
      )
    ] })
  ] });
};
var SearchModal_default = SearchModal;

// src/components/Header/HeaderMain.tsx
var import_jsx_runtime30 = require("react/jsx-runtime");
import_sdk2.builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY);
var Header2 = ({
  topBarContent,
  logoUrl,
  cartLogo,
  userLogo,
  countryLogo,
  hamBurgerLogo,
  topSearchTitle,
  topSearch,
  topBar = true,
  myAccountMenu,
  loginRoute,
  viewBasketRoute
}) => {
  const [isSidebarOpen, setSidebarOpen] = (0, import_react11.useState)(false);
  const [selectedCategory, setSelectedCategory] = (0, import_react11.useState)("");
  const [groupedData, setGroupedData] = (0, import_react11.useState)([]);
  const toggleSidebar = () => {
    if (isSidebarOpen) {
      removeOverflowClass();
    } else {
      addOverflowClass();
    }
    setSidebarOpen(!isSidebarOpen);
  };
  (0, import_react11.useEffect)(() => {
    const fetchBuilderConditions = async () => {
      try {
        const [builderResults, blogData] = await Promise.all([
          import_sdk2.builder.getAll("url-mapping-model-pim", {
            enrich: true,
            cache: false,
            limit: 100,
            query: {
              published: "published",
              data: {
                type: "condition",
                env: process.env.NEXT_PUBLIC_NODE_ENV?.toUpperCase()
              }
            }
          }),
          import_sdk2.builder.getAll("blog-data", {
            cacheSeconds: 60 * 1,
            // Seconds * Minutes
            cachebust: false,
            cache: true,
            staleCacheSeconds: 60 * 5,
            // Seconds * Minutes
            enrich: true
          })
        ]);
        const grouped = {};
        builderResults.forEach((item) => {
          const data = item.data;
          const categoryName = data?.categoryName ?? "Uncategorized";
          const categoryId = data?.categoryId ?? "";
          const condition = {
            id: data?.dataId ?? "",
            name: data?.name ?? "",
            slug: data?.url ?? ""
          };
          const sortingKey = data?.sortingKey ?? null;
          const blogContent2 = blogData?.find(
            (f) => f.data?.category?.toLowerCase() === categoryName.toLowerCase()
          )?.data;
          if (!grouped[categoryName]) {
            grouped[categoryName] = {
              categoryName,
              categoryId,
              conditions: [],
              categorySortingNumber: sortingKey,
              blogContent: blogContent2
            };
          }
          if (sortingKey !== null && (grouped[categoryName].categorySortingNumber === void 0 || grouped[categoryName].categorySortingNumber === null)) {
            grouped[categoryName].categorySortingNumber = sortingKey;
          }
          grouped[categoryName].conditions.push(condition);
        });
        const staticOrder = ["Weight Care", "Men's", "Women's", "General"];
        const sortedGrouped = Object.values(grouped).sort((a, b) => {
          const indexA = staticOrder.indexOf(a.categoryName);
          const indexB = staticOrder.indexOf(b.categoryName);
          if (indexA === -1 && indexB === -1) {
            return a.categoryName.localeCompare(b.categoryName);
          }
          if (indexA === -1) return 1;
          if (indexB === -1) return -1;
          return indexA - indexB;
        });
        setGroupedData(sortedGrouped);
      } catch {
        return null;
      }
    };
    fetchBuilderConditions();
  }, []);
  const categoriesData = (0, import_react11.useMemo)(() => {
    return groupedData.map(({ categoryName, categoryId }) => ({
      name: categoryName,
      slug: categoryId
    }));
  }, [groupedData]);
  const conditionsAssociateWithCategory = (0, import_react11.useMemo)(() => {
    const result = {};
    groupedData.forEach(({ categoryName, conditions }) => {
      result[categoryName] = conditions.map((c) => ({
        name: c.name,
        url: c.slug
      }));
    });
    return result;
  }, [groupedData]);
  const topBarVisible = topBar && !!topBarContent?.length;
  const blogContent = groupedData?.find(
    (f) => f.categoryName === selectedCategory
  )?.blogContent;
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
    "header",
    {
      className: cn(
        "relative box-border flex h-auto shrink-0 flex-col gap-5 bg-transparent",
        topBarVisible ? "" : "mt-6"
      ),
      "aria-label": "Page header",
      children: [
        topBarVisible && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          "div",
          {
            className: cn(
              "flex flex-col !h-10 max-h-10 gap-4 lg:flex-row items-center justify-center lg:gap-20 bg-red-600 py-1 text-white lg:py-2",
              topBarContent.every((s) => !s.shouldShowOnMobile) ? "max-lg:hidden" : ""
            ),
            children: topBarContent?.map((content) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
              "div",
              {
                className: cn(
                  "flex items-center gap-2",
                  content.shouldShowOnMobile ? "" : "hidden lg:flex"
                ),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                    import_image11.default,
                    {
                      height: 18,
                      width: 16,
                      src: content.topImageUrl || "",
                      alt: "info icon",
                      className: "shrink-0",
                      priority: true
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "text-xs-plus leading-[22.1px] text-white", children: content.topLabel })
                ]
              },
              content.topLabel
            ))
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
          "div",
          {
            onMouseLeave: () => {
              removeOverflowClass();
              setSelectedCategory("");
            },
            className: "max-w-full w-full  2xl:mx-auto 2xl:w-full 2xl:max-w-screen-2xl lg:px-6 relative flex flex-col px-5",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
                "div",
                {
                  className: cn(
                    "relative block items-center justify-between rounded-2.5xl duration-0 bg-white px-3 py-4 lg:flex lg:px-8 lg:py-3",
                    selectedCategory ? "lg:rounded-bl-none lg:rounded-br-none" : ""
                  ),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "flex items-center justify-between lg:block", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "flex items-center gap-[13px]", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                          Button,
                          {
                            className: "flex h-auto items-center p-0 text-gray-800 lg:hidden",
                            onClick: toggleSidebar,
                            "aria-label": "Toggle menu 1",
                            variant: "textGrey",
                            children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                              import_image11.default,
                              {
                                src: hamBurgerLogo || "",
                                alt: "hamburger menu icon",
                                className: "h-[13px] w-[15px]",
                                height: 13,
                                width: 15,
                                priority: true
                              }
                            )
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(logo_default, { src: logoUrl, height: 24, width: 192 })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                        NavItems_default,
                        {
                          isForMobileView: true,
                          loginRoute,
                          viewBasketRoute,
                          setSelectedCategory,
                          isSidebarOpen: true,
                          myAccountMenu,
                          cartLogo,
                          userLogo,
                          countryLogo
                        }
                      )
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "mt-4 flex lg:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                      SearchModal_default,
                      {
                        setSelectedCategory,
                        topSearchTitle,
                        topSearches: topSearch
                      }
                    ) }),
                    /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "hidden lg:block", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                      CategoriesSection_default,
                      {
                        selectedCategory,
                        setSelectedCategory,
                        categories: categoriesData
                      }
                    ) }),
                    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "hidden lg:flex lg:items-center", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                        SearchModal_default,
                        {
                          setSelectedCategory,
                          topSearchTitle,
                          topSearches: topSearch
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                        NavItems_default,
                        {
                          loginRoute,
                          viewBasketRoute,
                          setSelectedCategory,
                          isSidebarOpen: true,
                          myAccountMenu,
                          cartLogo,
                          userLogo,
                          countryLogo
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                MobileSidebar_default,
                {
                  isSidebarOpen,
                  setOpen: setSidebarOpen,
                  logoUrl,
                  conditionsAssociateWithCategory,
                  categories: categoriesData
                }
              ),
              selectedCategory && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
                CategoryPage_default,
                {
                  selectedCategory,
                  setSelectedCategory,
                  conditionsAssociateWithCategory,
                  blogContent
                }
              )
            ]
          }
        ),
        selectedCategory && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          "div",
          {
            className: cn(
              "fixed z-40 hidden w-full bg-black duration-300 lg:block",
              selectedCategory ? "opacity-40" : "opacity-0 hidden -z-30",
              topBarVisible ? "top-[128px] h-[calc(100vh-128px)]" : "top-[88px] h-[calc(100vh-88px)]"
            )
          }
        )
      ]
    }
  );
};
var HeaderMain_default = Header2;

// src/components/Header/Header.tsx
var import_jsx_runtime31 = require("react/jsx-runtime");
var Header3 = ({
  topBarContent,
  logoUrl,
  cartLogo,
  userLogo,
  countryLogo,
  hamBurgerLogo,
  topSearchTitle,
  topSearch,
  topBar = true,
  myAccountMenu,
  loginRoute,
  viewBasketRoute
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(ApolloProvider_default, { children: [
    process.env.NEXT_PUBLIC_NODE_ENV === "stage" && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(MarkerComponent_default, {}),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(RedirectRoute_default, { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ClientRootLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
      HeaderMain_default,
      {
        topBarContent,
        logoUrl,
        cartLogo,
        userLogo,
        countryLogo,
        hamBurgerLogo,
        topSearchTitle,
        topSearch,
        topBar,
        myAccountMenu,
        loginRoute,
        viewBasketRoute
      }
    ) }) }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Toaster, {})
  ] });
};
var Header_default = Header3;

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
      name: "topBarContent",
      friendlyName: "Top bar content",
      type: "list",
      max: 3,
      subFields: [
        {
          name: "topImageUrl",
          friendlyName: "Top bar image",
          type: "file",
          required: true,
          allowedFileTypes: ["jpeg", "png", "webp", "svg"]
        },
        {
          name: "topLabel",
          friendlyName: "A heading or introductory text",
          defaultValue: "Free next day delivery on orders over \xA335",
          type: "text",
          required: true
        },
        {
          name: "shouldShowOnMobile",
          friendlyName: "Is it visible on mobile?",
          defaultValue: "Free next day delivery on orders over \xA335",
          type: "boolean"
        }
      ],
      onChange: function(options) {
        if (options.get("topBarContent")?.length > 4) {
          options.set(
            "topBarContent",
            options.get("topBarContent")?.slice(0, 4)
          );
          alert("You can add a maximum of 4 items");
        }
      }
    },
    {
      name: "logoUrl",
      friendlyName: "Header Logo",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true
    },
    {
      name: "cartLogo",
      friendlyName: "Cart icon",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
      defaultValue: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fd046df90589b4646935d9bbf7e507827"
    },
    {
      name: "userLogo",
      friendlyName: "User logo icon",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
      defaultValue: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F0bc623fade2b4024a72c5b16ae1dfb7b"
    },
    {
      name: "countryLogo",
      friendlyName: "Country logo icon",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
      defaultValue: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2Fb44f5b942a45406db6b06998380cba1c"
    },
    {
      name: "hamBurgerLogo",
      friendlyName: "Hamburger icon",
      type: "file",
      allowedFileTypes: ["jpeg", "png", "webp", "svg"],
      required: true,
      defaultValue: "https://cdn.builder.io/api/v1/image/assets%2F25a09be4714549c0b92da76c94500ea8%2F21f23bfe76664292a06a1034033bf306"
    },
    {
      name: "topSearchTitle",
      friendlyName: "Top search title",
      defaultValue: "Top searches on Simple",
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
      defaultValue: "/login/",
      type: "string",
      required: false
    },
    {
      name: "viewBasketRoute",
      friendlyName: "Route to redirect to basket page when clicking on View Basket button",
      defaultValue: "/basket/",
      type: "string",
      required: false
    }
  ]
};

// src/index.tsx
var index_default = {
  Header: Header_default,
  HeaderConfig,
  Footer: Footer_default,
  FooterConfig,
  AuthContext,
  AuthProvider
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AuthContext,
  AuthProvider,
  Footer,
  FooterConfig,
  Header,
  HeaderConfig
});
//# sourceMappingURL=index.cjs.map