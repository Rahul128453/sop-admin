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

export const AuthContext = createContext<AuthContextProps | undefined>(
  undefined
);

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
      } else {
        await fetchRequest<APIResponse<LogOutResponse>>(
          "auth/logout",
          "POST",
          {
            user_id: user?.id,
            token: token.value,
          },
          "auth"
        );
      }

      setUser(null);
      await handleDeleteCookie();
      localStorage.removeItem("authUser");
      localStorage.removeItem("lastActivity");
      router.push(`${window.location.origin}/login`);
      toast({
        title: "Successfully logged out",
        description: "You have been signed out of your account.",
        variant: "success",
      });
    } catch {
      toast({
        title: "Request Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    }
  }, [router, user?.id]);

  return (
    <AuthContext.Provider value={{ user, loading, logout, setUser }}>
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
