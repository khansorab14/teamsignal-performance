"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const TIMEOUT_IN_MS = 15 * 60 * 1000; // 15 Minutes

export default function SessionTimeoutProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const logout = async () => {
    try {
      // Call your existing logout API to clear cookies
      await axios.post("/api/auth/logout");
      router.push("/?reason=timeout");
    //   window.location.href = "/login?reason=timeout";
    } 
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    catch (error:any) {
        router.push("/");
    }
  };

  const resetTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(logout, TIMEOUT_IN_MS);
  };

  useEffect(() => {
    // Events that signify the user is active
    const events = ["mousedown", "keydown", "scroll", "touchstart"];

    // Initialize timer
    resetTimer();

    // Add event listeners
    events.forEach((event) => {
      window.addEventListener(event, resetTimer);
    });

    // Cleanup
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, []);

  return <>{children}</>;
}