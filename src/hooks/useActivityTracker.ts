"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuth } from "@/components/context/AuthContext";

const useActivityTracker = () => {
  const router = useRouter();
  const { logout } = useAuth();
  useEffect(() => {
    const updateLastActivity = () => {
      localStorage.setItem("lastActivity", new Date().toISOString());
    };

    const checkInactivity = () => {
      const lastActivity = localStorage.getItem("lastActivity");
      if (lastActivity) {
        const diffMs = Math.abs(
          new Date().getTime() - new Date(lastActivity).getTime(),
        );
        const minutesInactive = Math.floor(diffMs / (1000 * 60));
        if (minutesInactive >= 30) {
          localStorage.removeItem("lastActivity");
          logout(); // Redirect to home page
        }
      }
    };

    // Initialize last activity on first load
    updateLastActivity();

    // Event listeners for user activity
    document.addEventListener("mousemove", updateLastActivity);
    document.addEventListener("click", updateLastActivity);

    // Set interval to check for inactivity
    const interval = setInterval(checkInactivity, 1000);

    // Cleanup listeners and interval on component unmount
    return () => {
      document.removeEventListener("mousemove", updateLastActivity);
      document.removeEventListener("click", updateLastActivity);
      clearInterval(interval);
    };
  }, [logout, router]);
};

export default useActivityTracker;
