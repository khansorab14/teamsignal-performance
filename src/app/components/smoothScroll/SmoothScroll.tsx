"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      lerp: 0.08,
      smoothWheel: true,
      // smoothTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
      autoResize: true,
      syncTouch: false,
      autoRaf: true,
    });

    // SCROLL TO TOP ON ROUTE CHANGE
    lenis.scrollTo(0, {
      immediate: true,
    });

    // Keep a global reference for debugging/manual control.
    window.__lenisInstance = lenis;

    return () => {
      lenis.destroy();

      window.__lenisInstance = undefined;
    };
  }, [pathname]);

  return null;
}
