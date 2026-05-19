"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";

interface CustomAnimationProps {
  children: ReactNode;
  delay?: number; // Optional: to stagger animations in a list
  className?:string;
}

export default function CustomAnimation({ children, delay = 0, className }: CustomAnimationProps) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname} // This forces a re-mount on navigation
      // 1. Starting state (corresponds to 'from' in keyframes)
      initial={{ 
        opacity: 0, 
        y: 30 
      }}
      // 2. Ending state (corresponds to 'to' in keyframes)
      whileInView={{ 
        opacity: 1, 
        y: 0 
      }}
      // 3. Only animate once when it enters the viewport
      viewport={{ once: true, margin: "-100px" }}
      // 4. Smoothness settings
      transition={{
        duration: 0.8,
        delay: delay,
        ease: [0.21, 0.47, 0.32, 0.98], // Custom cubic-bezier for a premium feel
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}