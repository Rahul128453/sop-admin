"use client";

import { useRouter } from "next/navigation";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { toast } from "@/hooks/use-toast";
import type { APIResponse } from "@/lib/types";
import { fetchRequest, handleDeleteCookie, handleGetCookie } from "@/lib/utils";

import type {
  AuthContextProps,
  LogOutResponse,
  UserDetails,
} from "./constants";

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load user data from cookies on mount
  useEffect(() => {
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

  // Logout function
  const logout = useCallback(async () => {
    try {
      const token = await handleGetCookie("token");

      if (!token?.value) {
        throw new Error("Token not found. Unable to log out.");
      }

      await fetchRequest<APIResponse<LogOutResponse>>(
        "auth/logout",
        "POST",
        {
          user_id: user?.id,
          token: token.value,
        },
        "auth",
      );

      // Clear all authentication-related data
      setUser(null);
      handleDeleteCookie();
      localStorage.removeItem("authUser");
      localStorage.removeItem("lastActivity");
      router.push("/login");
    } catch {
      toast({
        title: "Request Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    }
  }, [user, router]);

  // Verify token and update user state
  const tokenVerify = useCallback(
    async (tokenVerifyData: string, refreshToken: string) => {
      try {
        const { data, success } = await fetchRequest<APIResponse<UserDetails>>(
          "auth/token-verify",
          "POST",
          { token: tokenVerifyData },
          "auth",
        );

        if (!success || !data?.data) {
          throw new Error("Invalid token.");
        }

        setUser({ ...data.data, refreshToken });
        router.push("/");
      } catch {
        toast({
          title: "Token Verification Failed",
          description: "Invalid or expired token. Please log in again.",
          variant: "destructive",
        });
        setUser(null);
        router.push("/login");
      }
    },
    [router],
  );

  return (
    <AuthContext.Provider value={{ user, loading, tokenVerify, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook for consuming authentication context
export const useAuth = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
