"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./WhatsAppAction.module.css";

type WhatsAppActionProps = {
  message: string;
  label?: string;
  className?: string;
};

const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:4000/api/v1";

type PublicSettings = {
  brandName: string;
  supportEmail: string;
  tagline: string;
  domain: string;
  customerPromise: string;
  updatedAt: string;
};

const fallbackPublicSettings: PublicSettings = {
  brandName: "PlugTechZM",
  supportEmail: "charleshangoma7@gmail.com",
  tagline: "Zambia's Fast Tech Plug",
  domain: "plugtechzm.app",
  customerPromise: "Inspected laptops, phones, gadgets, and accessories with plain-language guidance before you buy.",
  updatedAt: "2026-08-04T00:00:00.000Z",
};

function usePublicSettings() {
  const [settings, setSettings] = useState<PublicSettings>(fallbackPublicSettings);

  useEffect(() => {
    let cancelled = false;

    async function loadSettings() {
      try {
        const response = await fetch(`${apiBase}/settings/public`, { cache: "no-store" });
        if (!response.ok) return;
        const nextSettings = (await response.json()) as PublicSettings;
        if (!cancelled) setSettings((current) => ({ ...current, ...nextSettings }));
      } catch {
        // Fallback shared settings keep the storefront usable without the API.
      }
    }

    void loadSettings();

    return () => {
      cancelled = true;
    };
  }, []);

  return settings;
}

export function WhatsAppAction({ message, label = "WhatsApp", className }: WhatsAppActionProps) {
  const href = useMemo(() => `${apiBase}/contact/whatsapp?message=${encodeURIComponent(message)}`, [message]);

  return (
    <a className={[styles.action, className ?? ""].join(" ")} href={href} aria-label={`${label} PlugTechZM`}>
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
}

export function PublicEmailLink({ className }: { className?: string }) {
  const settings = usePublicSettings();

  return (
    <a className={className} href={`mailto:${settings.supportEmail}`}>
      {settings.supportEmail}
    </a>
  );
}

function WhatsAppIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.2a8.5 8.5 0 0 0-7.3 12.8l-1 4.1 4.2-1a8.5 8.5 0 1 0 4.1-15.9Zm0 1.8a6.7 6.7 0 0 1 5.7 10.3 6.7 6.7 0 0 1-8.9 2.1l-.3-.2-2.2.5.5-2.1-.2-.3A6.7 6.7 0 0 1 12 5Zm-2.2 3.4c-.2 0-.5.1-.7.4-.2.3-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.6 4 3.5 2 .7 2.4.5 2.8.5.4-.1 1.3-.6 1.5-1.1.2-.6.2-1 .1-1.1l-1.9-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1a5.5 5.5 0 0 1-2.8-2.4c-.1-.3 0-.4.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2c-.2-.4-.4-.4-.6-.4h-.6Z" />
    </svg>
  );
}
