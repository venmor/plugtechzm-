"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Product } from "@plugtechzm/shared";
import { getCategory, totalStock } from "@plugtechzm/shared";
import { WhatsAppAction } from "./WhatsAppAction";
import { formatZmw, getAvailabilityMessage, getNewArrivalProducts } from "./storefrontData";
import {
  readRecentlyViewed,
  readStorefrontPreferences,
  rememberProductView,
  STOREFRONT_EVENT,
  type StorefrontPreferences,
} from "./storefrontStorage";
import styles from "./ProductRecommendations.module.css";

type ProductRecommendationsProps = {
  products: Product[];
};

type ScoredProduct = {
  product: Product;
  reason: string;
  score: number;
};

export function ProductRecommendations({ products }: ProductRecommendationsProps) {
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [preferences, setPreferences] = useState<StorefrontPreferences>({});

  useEffect(() => {
    const sync = () => {
      setRecentIds(readRecentlyViewed());
      setPreferences(readStorefrontPreferences());
    };

    sync();
    window.addEventListener(STOREFRONT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STOREFRONT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const recentProducts = useMemo(
    () => recentIds.map((id) => products.find((product) => product.id === id)).filter((product): product is Product => Boolean(product)).slice(0, 6),
    [products, recentIds],
  );

  const newArrivals = useMemo(() => getNewArrivalProducts(products, 6), [products]);
  const recommended = useMemo(() => scoreRecommendations(products, preferences, recentProducts, newArrivals), [newArrivals, preferences, products, recentProducts]);

  return (
    <section className={styles.section} aria-labelledby="recommendations-title">
      <div className={styles.heading}>
        <p>Fresh picks</p>
        <h2 id="recommendations-title">New arrivals and recommended products</h2>
      </div>
      <ProductRail id="new-arrivals" label="New at PlugTechZM" products={newArrivals.map((product) => ({ product, reason: "Sorted by arrival rank", score: 0 }))} />
      <ProductRail label="Recommended for you" products={recommended} />
      {recentProducts.length ? (
        <ProductRail id="recently-viewed" label="Recently viewed" products={recentProducts.map((product) => ({ product, reason: "Saved on this device", score: 0 }))} />
      ) : null}
    </section>
  );
}

function scoreRecommendations(products: Product[], preferences: StorefrontPreferences, recentProducts: Product[], newArrivals: Product[]): ScoredProduct[] {
  const recentCategories = new Set(recentProducts.map((product) => product.categoryId));
  const recentProductIds = new Set(recentProducts.map((product) => product.id));
  const newArrivalIds = new Set(newArrivals.map((product) => product.id));
  const query = preferences.query?.trim().toLowerCase() ?? "";
  const candidatesWithoutRepeats = products.filter((product) => !newArrivalIds.has(product.id) && !recentProductIds.has(product.id));
  const candidatesWithoutNewArrivals = products.filter((product) => !newArrivalIds.has(product.id));
  const candidateProducts = candidatesWithoutRepeats.length >= 4
    ? candidatesWithoutRepeats
    : candidatesWithoutNewArrivals.length
      ? candidatesWithoutNewArrivals
      : products;

  const scored = candidateProducts
    .map((product) => {
      const searchable = [product.name, product.brand, product.model, product.subcategory, ...product.tags, ...Object.values(product.specs)].join(" ").toLowerCase();
      let score = 0;
      const reasons: string[] = [];

      if (preferences.categoryId && product.categoryId === preferences.categoryId) {
        score += 36;
        reasons.push(`Matches ${getCategory(product.categoryId).label}`);
      }

      if (recentCategories.has(product.categoryId)) {
        score += 28;
        reasons.push(`Because you viewed ${getCategory(product.categoryId).label.toLowerCase()}`);
      }

      if (query && searchable.includes(query)) {
        score += 24;
        reasons.push("Matches your search");
      }

      if (preferences.conditionId && product.conditionId === preferences.conditionId) {
        score += 14;
        reasons.push("Matches selected condition");
      }

      if (preferences.laybyOnly && product.layby.available) {
        score += 12;
        reasons.push("Layby available");
      }

      if (preferences.inStockOnly && totalStock(product) > 0) {
        score += 10;
        reasons.push("In stock");
      }

      if (preferences.maxPrice && product.price <= preferences.maxPrice) {
        score += 8;
        reasons.push(`Within ${formatZmw(preferences.maxPrice)}`);
      }

      if (product.featured) score += 8;
      if (totalStock(product) > 0) score += 6;
      score += Math.max(0, 8 - product.arrivalRank);
      score += product.rating;

      return {
        product,
        reason: reasons[0] ?? "Featured in-stock pick",
        score,
      };
    })
    .toSorted((a, b) => b.score - a.score || b.product.rating - a.product.rating || a.product.dealRank - b.product.dealRank);

  return diversifyByCategory(scored, 6);
}

function diversifyByCategory(scoredProducts: ScoredProduct[], limit: number) {
  const selected: ScoredProduct[] = [];
  const selectedCategories = new Set<string>();

  for (const item of scoredProducts) {
    if (selectedCategories.has(item.product.categoryId)) continue;
    selected.push(item);
    selectedCategories.add(item.product.categoryId);
    if (selected.length === limit) return selected;
  }

  for (const item of scoredProducts) {
    if (selected.some((selectedItem) => selectedItem.product.id === item.product.id)) continue;
    selected.push(item);
    if (selected.length === limit) return selected;
  }

  return selected;
}

function ProductRail({
  id,
  label,
  products,
  emptyText,
}: {
  id?: string;
  label: string;
  products: ScoredProduct[];
  emptyText?: string;
}) {
  return (
    <div className={styles.railBlock} id={id}>
      <div className={styles.railHeader}>
        <h3>{label}</h3>
        <span>{products.length ? `${products.length} picks` : emptyText}</span>
      </div>
      {products.length ? (
        <div className={styles.rail} aria-label={label}>
          {products.map(({ product, reason }, index) => (
            <article className={styles.card} key={`${label}-${product.id}`}>
              <Link className={styles.media} href={`/products/${product.id}`} onClick={() => rememberProductView(product.id)}>
                <Image src={product.image} alt={product.name} fill priority={index < 3} sizes="(max-width: 700px) 74vw, 260px" />
              </Link>
              <div className={styles.cardBody}>
                <span className={styles.reason}>{reason}</span>
                <h4>
                  <Link href={`/products/${product.id}`} onClick={() => rememberProductView(product.id)}>
                    {product.name}
                  </Link>
                </h4>
                <div className={styles.price}>
                  <strong>{formatZmw(product.price)}</strong>
                  {product.oldPrice ? <span>{formatZmw(product.oldPrice)}</span> : null}
                </div>
                <p>{getAvailabilityMessage(product)}</p>
                <div className={styles.actions}>
                  <Link href={`/products/${product.id}`} onClick={() => rememberProductView(product.id)}>
                    Details
                  </Link>
                  <WhatsAppAction
                    label="WhatsApp"
                    message={`Hello PlugTechZM, I am interested in ${product.name} (${product.sku}) at ${formatZmw(product.price)}.`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
