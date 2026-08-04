"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./NewArrivalsPrompt.module.css";

const PROMPT_KEY = "plugtechzm.newArrivalsPromptSeenAt";
const PROMPT_DELAY_MS = 12000;
const PROMPT_COOLDOWN_MS = 1000 * 60 * 60 * 24 * 7;

function isTypingTarget(element: Element | null) {
  if (!element) return false;
  const tagName = element.tagName.toLowerCase();
  return tagName === "input" || tagName === "textarea" || tagName === "select" || element.getAttribute("contenteditable") === "true";
}

function wasSeenRecently() {
  try {
    const seenAt = window.localStorage.getItem(PROMPT_KEY);
    if (!seenAt) return false;
    return Date.now() - Number(seenAt) < PROMPT_COOLDOWN_MS;
  } catch {
    return true;
  }
}

function markSeen() {
  try {
    window.localStorage.setItem(PROMPT_KEY, String(Date.now()));
  } catch {
    // Storage can be unavailable in private browsing; the prompt still closes.
  }
}

export function NewArrivalsPrompt() {
  const [open, setOpen] = useState(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (wasSeenRecently()) return;

    let cancelled = false;
    let retryTimer: number | undefined;

    const showPrompt = () => {
      if (cancelled || open || wasSeenRecently()) return;

      if (isTypingTarget(document.activeElement)) {
        retryTimer = window.setTimeout(showPrompt, 3000);
        return;
      }

      previousFocusRef.current = document.activeElement as HTMLElement | null;
      markSeen();
      setOpen(true);
    };

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      if (window.scrollY / scrollable >= 0.3) {
        showPrompt();
      }
    };

    const timer = window.setTimeout(showPrompt, PROMPT_DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (retryTimer) window.clearTimeout(retryTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  useEffect(() => {
    if (open) sheetRef.current?.focus();
  }, [open]);

  function closePrompt() {
    markSeen();
    setOpen(false);
    window.setTimeout(() => previousFocusRef.current?.focus(), 0);
  }

  function viewNewArrivals() {
    const target = document.getElementById("new-arrivals");
    closePrompt();
    target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  if (!open) return null;

  return (
    <div className={styles.sheet} ref={sheetRef} role="dialog" aria-labelledby="fresh-stock-title" tabIndex={-1} onKeyDown={(event) => event.key === "Escape" && closePrompt()}>
      <button className={styles.close} type="button" onClick={closePrompt} aria-label="Close fresh stock prompt">
        x
      </button>
      <div>
        <h2 id="fresh-stock-title">Fresh stock just landed</h2>
        <p>Explore the latest phones, laptops, and accessories in the PlugTechZM catalogue.</p>
      </div>
      <button className={styles.cta} type="button" onClick={viewNewArrivals}>
        See new arrivals
      </button>
    </div>
  );
}
