export type ManagementSettings = {
  brandName: string;
  tagline: string;
  domain: string;
  supportEmail: string;
  whatsappLocal: string;
  whatsappE164: string;
  customerPromise: string;
  updatedAt: string;
};

export const defaultManagementSettings: ManagementSettings = {
  brandName: "PlugTechZM",
  tagline: "Zambia's Fast Tech Plug",
  domain: "plugtechzm.app",
  supportEmail: "charleshangoma7@gmail.com",
  whatsappLocal: "0770848728",
  whatsappE164: "260770848728",
  customerPromise: "Inspected laptops, phones, gadgets, and accessories with plain-language guidance before you buy.",
  updatedAt: "2026-08-04T00:00:00.000Z",
};

export const brandConfig = {
  name: defaultManagementSettings.brandName,
  domain: defaultManagementSettings.domain,
  tagline: defaultManagementSettings.tagline,
  whatsappLocal: defaultManagementSettings.whatsappLocal,
  whatsappE164: defaultManagementSettings.whatsappE164,
  email: defaultManagementSettings.supportEmail,
  currency: "ZMW",
  country: "Zambia",
} as const;

export function formatZmw(amount: number): string {
  return new Intl.NumberFormat("en-ZM", {
    style: "currency",
    currency: brandConfig.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string, whatsappE164 = brandConfig.whatsappE164): string {
  return `https://wa.me/${whatsappE164}?text=${encodeURIComponent(message)}`;
}
