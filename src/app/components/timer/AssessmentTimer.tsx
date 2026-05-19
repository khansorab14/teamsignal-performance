"use client";
import { useEffect, useState, useRef } from "react";
import formStyles from "@/app/components/form/form.module.scss";

interface TimerProps {
  duration?: number;
  resetTrigger?: number;
  icon?: string;
  onComplete?: () => void;
  persistKey?: string;
  autoStart?: boolean;
}

export default function AssessmentTimer({
  duration = 60,
  resetTrigger = 0,
  onComplete,
  icon,
  persistKey,
  autoStart = false,
}: TimerProps) {
  // Initialize time. If autoStart is true, use duration; otherwise 0 until triggered.
  const [time, setTime] = useState(autoStart ? duration : 0);
  const [isActive, setIsActive] = useState<boolean>(autoStart);

  const onCompleteRef = useRef(onComplete);
  const prevResetRef = useRef(resetTrigger);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Handle the Start/Reset Trigger
  useEffect(() => {
    if (resetTrigger > 0 && prevResetRef.current !== resetTrigger) {
      setIsActive(true);
      setTime(duration);

      // If persisting, we set a fresh end time on trigger
      if (persistKey) {
        const newEndTime = Date.now() + duration * 1000;
        localStorage.setItem(persistKey, newEndTime.toString());
      }
    }
    prevResetRef.current = resetTrigger;
  }, [resetTrigger, duration, persistKey]);

  // Main Interval Logic
  useEffect(() => {
    if (!isActive) return;

    let interval: NodeJS.Timeout;

    if (persistKey) {
      // PERSISTENT LOGIC
      const stored = localStorage.getItem(persistKey);
      let endTime = stored ? Number(stored) : Date.now() + duration * 1000;

      // Ensure storage is synced if it wasn't there
      if (!stored) localStorage.setItem(persistKey, endTime.toString());

      interval = setInterval(() => {
        const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
        setTime(remaining);

        if (remaining <= 0) {
          clearInterval(interval);
          localStorage.removeItem(persistKey);
          setIsActive(false);
          onCompleteRef.current?.();
        }
      }, 1000);
    } else {
      // SIMPLE COUNTDOWN LOGIC
      interval = setInterval(() => {
        setTime((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsActive(false);
            onCompleteRef.current?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, persistKey]); // Only re-run if active state changes

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <p className={formStyles.timer}>
      <span className={`icon ${icon ? icon : ""}`}></span>
      {formatTime(time)}
    </p>
  );
}