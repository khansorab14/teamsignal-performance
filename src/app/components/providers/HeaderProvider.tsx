"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import Header from "@/app/components/common/header";

export default function HeaderProvider() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  const hiddenHeaderRoutes = [
    "/login",
    "/verify-otp",
    "/set-password",
    "/registeration-success",
    "/team-habits",
    "/assessment",
    // "/assessments" // Added your new path here
  ];

  const isHiddenRoute = hiddenHeaderRoutes.includes(pathname);

  // Don't show header on login page
  const shouldShowHeader = !isHiddenRoute && isLoggedIn;

  const checkSession = useCallback(() => {
    const cookieString = document.cookie;
    // Check for the client-readable authentication cookie
    const hasSession = cookieString.includes("user_authenticated=true");

    // console.log("Checking session - user_authenticated present:", hasSession, "Current cookies:", document.cookie);

    setIsLoggedIn((prevState) => {
      if (prevState !== hasSession) {
        console.log("Session state changed from", prevState, "to", hasSession);
      }
      return hasSession;
    });
  }, []);

  useEffect(() => {
    checkSession();
    setIsMounted(true);
    const interval = setInterval(checkSession, 200);
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log("Page became visible, checking session...");
        checkSession();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Check on focus event
    const handleFocus = () => {
      checkSession();
    };
    window.addEventListener("focus", handleFocus);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
      // window.removeEventListener("local-auth-change", handleManualCheck);
    };
  }, [checkSession]);

  // Don't render anything until mounted to avoid hydration mismatch
  if (!isMounted) {
    return null;
  }

  // Don't render header on login page
  if (!shouldShowHeader) {
    return null;
  }

  console.log("HeaderProvider rendering with isLoggedIn:", isLoggedIn);
  return <Header isLoggedIn={isLoggedIn} />;
}
