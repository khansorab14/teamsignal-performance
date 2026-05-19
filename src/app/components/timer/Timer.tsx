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

export default function Timer({
  duration = 60,
  resetTrigger = 0,
  onComplete,
  icon,
  persistKey,
  autoStart = false,
}: TimerProps) {
  const [time, setTime] = useState(autoStart ? duration : 0);
  const [isActive, setIsActive] = useState<boolean>(autoStart);

  const onCompleteRef = useRef(onComplete);
  const prevResetRef = useRef(resetTrigger); // ✅ track previous value

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    // Detect if resetTrigger changed to start the timer
    if (resetTrigger > 0 && prevResetRef.current !== resetTrigger) {
      setIsActive(true);
      setTime(duration);
    }
    prevResetRef.current = resetTrigger;
  }, [resetTrigger, duration]);

  useEffect(() => {
    if (!isActive) return;

    let interval: NodeJS.Timeout;
    let endTime: number;

    const stored = persistKey ? localStorage.getItem(persistKey) : null;

    // ✅ Detect actual change (NOT value)
    // const isReset = prevResetRef.current !== resetTrigger;
    // prevResetRef.current = resetTrigger;

    if (persistKey) {
      // If triggered by reset, overwrite the old storage
      if (!stored || prevResetRef.current === resetTrigger) {
        endTime = Date.now() + duration * 1000;
        localStorage.setItem(persistKey, endTime.toString());
      } else {
        endTime = Number(stored);
      }

      interval = setInterval(() => {
        const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
        setTime(remaining);

        if (remaining <= 0) {
          clearInterval(interval);
          localStorage.removeItem(persistKey);
          setIsActive(false); // Timer finished
          onCompleteRef.current?.();
        }
      }, 1000);
    } else {
      interval = setInterval(() => {
        setTime((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsActive(false); // Timer finished
            onCompleteRef.current?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, duration, persistKey]);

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