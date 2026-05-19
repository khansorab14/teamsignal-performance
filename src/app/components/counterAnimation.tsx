"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

interface CounterProps {
  value: number;
  duration?: number;
}

export default function CounterAnimation({ value, duration = 2 }: CounterProps) {
  const count = useMotionValue(0);
  const inrFormatter = new Intl.NumberFormat("en-IN");

  const formattedValue = useTransform(count, (latest: number) => {
    const roundedValue = Math.round(latest);
    return inrFormatter.format(roundedValue);
  });


  // const rounded = useTransform(count, (latest: number) => Math.round(latest));
  
  // 1. Create a ref for the element we want to watch
  const ref = useRef(null);
  
  // 2. Hook to detect if the element is in the viewport
  // once: true ensures it only animates the first time it's seen
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    // 3. Only start the animation if isInView is true
    if (isInView) {
      const controls = animate(count, value, {
        duration: duration,
        ease: "easeOut",
      });

      return () => controls.stop();
    }
  }, [count, value, duration, isInView]);

  // 4. Attach the ref to the motion.span
  return <motion.span ref={ref}>{formattedValue}</motion.span>;
}