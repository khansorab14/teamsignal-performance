"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface customAnimationFadeInProps {
  children: ReactNode;
  delay?: number; // Optional: to stagger animations in a list
  className?:string;
}

export default function customAnimationFadeIn({ children, delay = 0, className }: customAnimationFadeInProps) {
  return (
    <motion.div
      // 1. Starting state (corresponds to 'from' in keyframes)
      initial={{ 
        opacity: 0, 
      }}
      // 2. Ending state (corresponds to 'to' in keyframes)
      whileInView={{ 
        opacity: 1, 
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