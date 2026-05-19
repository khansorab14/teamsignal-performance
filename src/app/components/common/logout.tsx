"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./profilePopover.module.scss";

export default function LogoutButton({
  className,
  showIcon,
}: {
  className?: string;
  showIcon?: boolean;
}) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // const handleLogout = async () => {
  //   try {
  //     setIsLoggingOut(true);

  //     // Call our internal logout API
  //     const res = await axios.post("/api/auth/logout");

  //     if (res.data.success) {
  //       // Clear any local storage/state if you use it
  //       localStorage.clear();

  //       // Redirect to sign-up or login page
  //       // refresh() ensures the Middleware re-runs immediately
  //       router.push("/home");
  //       router.refresh();
  //     }
  //   } catch (error) {
  //     console.error("Logout failed", error);
  //   } finally {
  //     setIsLoggingOut(false);
  //   }
  // };

  const handleLogout = async () => {
    if (isLoggingOut) return; // Prevent multiple clicks

    try {
      setIsLoggingOut(true);

      // 1. Clear local data IMMEDIATELY
      localStorage.clear();
      sessionStorage.clear();

      // 2. Call the API to clear cookies
      const res = await axios.post("/api/auth/logout");

      if (res?.data?.success) {
        // 3. Force a hard redirect to the home page.
        // This is more reliable than router.push for logouts
        // because it ensures all Auth contexts/states are wiped clean.
        window.location.href = "/home";
      }
    } catch (error) {
      console.error("Logout failed", error);
      // Even if the API fails, the user expects to be logged out locally
      window.location.href = "/login";
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={isLoggingOut}
      className={`${styles.logoutBtn} ${isLoggingOut ? styles.loading : ""} ${className}`}
    >
      {showIcon && <span className="icon icon-logout-2"></span>}
      {isLoggingOut ? "Logging out..." : "Logout"}
    </button>
  );
}
