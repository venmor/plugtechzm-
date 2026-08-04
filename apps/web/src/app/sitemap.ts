import type { MetadataRoute } from "next";
import { products } from "@plugtechzm/shared";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://plugtechzm.app";
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-08-04"),
      priority: 1,
    },
    ...products.map((product) => ({
      url: `${baseUrl}/products/${product.id}`,
      lastModified: new Date("2026-08-04"),
      priority: 0.8,
    })),
  ];
}
