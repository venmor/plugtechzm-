"use client";

export const RECENTLY_VIEWED_KEY = "plugtechzm.recentlyViewed:v1";
export const STOREFRONT_PREFERENCES_KEY = "plugtechzm.storefrontPreferences:v1";
export const STOREFRONT_EVENT = "plugtechzm:storefront-preferences";

export type StorefrontPreferences = {
  query?: string;
  categoryId?: string;
  conditionId?: string;
  laybyOnly?: boolean;
  inStockOnly?: boolean;
  maxPrice?: number;
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readRecentlyViewed(): string[] {
  if (!canUseStorage()) return [];

  try {
    const value = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function rememberProductView(productId: string) {
  if (!canUseStorage()) return;

  const nextIds = [productId, ...readRecentlyViewed().filter((id) => id !== productId)].slice(0, 8);
  window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(nextIds));
  window.dispatchEvent(new CustomEvent(STOREFRONT_EVENT));
}

export function readStorefrontPreferences(): StorefrontPreferences {
  if (!canUseStorage()) return {};

  try {
    const value = window.localStorage.getItem(STOREFRONT_PREFERENCES_KEY);
    const parsed = value ? JSON.parse(value) : {};
    return parsed && typeof parsed === "object" ? (parsed as StorefrontPreferences) : {};
  } catch {
    return {};
  }
}

export function saveStorefrontPreferences(nextPreferences: StorefrontPreferences) {
  if (!canUseStorage()) return;

  const cleaned: StorefrontPreferences = {};

  for (const [key, value] of Object.entries(nextPreferences)) {
    if (value === undefined || value === "" || value === "all" || value === false) continue;
    cleaned[key as keyof StorefrontPreferences] = value as never;
  }

  window.localStorage.setItem(STOREFRONT_PREFERENCES_KEY, JSON.stringify(cleaned));
  window.dispatchEvent(new CustomEvent(STOREFRONT_EVENT));
}
