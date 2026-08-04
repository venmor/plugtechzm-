"use client";

import { useEffect, useState } from "react";
import { defaultManagementSettings, type ManagementSettings } from "@plugtechzm/shared";
import panelStyles from "./Panel.module.css";
import styles from "./ManagementSettingsPanel.module.css";

const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:4000/api/v1";

const editableFields: {
  key: keyof Pick<ManagementSettings, "brandName" | "tagline" | "domain" | "supportEmail" | "whatsappLocal" | "whatsappE164" | "customerPromise">;
  label: string;
  type?: string;
  help: string;
}[] = [
  { key: "brandName", label: "Brand name", help: "Shown in the website header and browser metadata." },
  { key: "tagline", label: "Tagline", help: "Short public brand line under the logo." },
  { key: "domain", label: "Domain", help: "Public website domain used by SEO metadata." },
  { key: "supportEmail", label: "Support email", type: "email", help: "Customer support email shown in the footer." },
  { key: "whatsappLocal", label: "WhatsApp local format", help: "Internal/admin readable phone format." },
  { key: "whatsappE164", label: "WhatsApp link number", help: "Digits used for WhatsApp links. Do not include spaces." },
  { key: "customerPromise", label: "Customer promise", help: "Plain sentence used by public contact and brand copy." },
];

export function ManagementSettingsPanel() {
  const [settings, setSettings] = useState<ManagementSettings>(defaultManagementSettings);
  const [status, setStatus] = useState("Ready");

  useEffect(() => {
    let cancelled = false;

    async function loadSettings() {
      setStatus("Loading current settings");
      try {
        const response = await fetch(`${apiBase}/admin/settings/management`, { cache: "no-store" });
        if (!response.ok) throw new Error("Settings API unavailable");
        const nextSettings = (await response.json()) as ManagementSettings;
        if (!cancelled) {
          setSettings(nextSettings);
          setStatus("Loaded");
        }
      } catch {
        if (!cancelled) setStatus("Using defaults until the API is reachable");
      }
    }

    void loadSettings();

    return () => {
      cancelled = true;
    };
  }, []);

  async function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Saving");

    try {
      const response = await fetch(`${apiBase}/admin/settings/management`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!response.ok) throw new Error("Save failed");
      const nextSettings = (await response.json()) as ManagementSettings;
      setSettings(nextSettings);
      setStatus("Saved");
    } catch {
      setStatus("Could not save. Check that the API container is running.");
    }
  }

  return (
    <section className={panelStyles.panel} id="settings">
      <div className={panelStyles.panelHeader}>
        <div>
          <p>Management settings</p>
          <h2>Public contact and brand info</h2>
        </div>
        <span className={styles.status}>{status}</span>
      </div>
      <form className={styles.form} onSubmit={saveSettings}>
        {editableFields.map((field) => (
          <label key={field.key}>
            <span>{field.label}</span>
            {field.key === "customerPromise" ? (
              <textarea
                value={settings[field.key]}
                onChange={(event) => setSettings((current) => ({ ...current, [field.key]: event.target.value }))}
              />
            ) : (
              <input
                type={field.type ?? "text"}
                value={settings[field.key]}
                onChange={(event) => setSettings((current) => ({ ...current, [field.key]: event.target.value }))}
              />
            )}
            <small>{field.help}</small>
          </label>
        ))}
        <button type="submit">Save settings</button>
      </form>
    </section>
  );
}
