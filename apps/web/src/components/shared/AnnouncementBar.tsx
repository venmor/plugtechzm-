"use client";

import { useEffect, useState } from "react";
import styles from "./AnnouncementBar.module.css";

type AnnouncementBarProps = {
  messages: string[];
};

export function AnnouncementBar({ messages }: AnnouncementBarProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setReducedMotion(mediaQuery.matches);

    syncMotionPreference();
    mediaQuery.addEventListener("change", syncMotionPreference);
    return () => mediaQuery.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || messages.length < 2) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % messages.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [messages.length, paused, reducedMotion]);

  return (
    <div
      className={styles.bar}
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span aria-live="polite">{messages[index]}</span>
    </div>
  );
}
