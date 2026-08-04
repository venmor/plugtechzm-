"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@plugtechzm/shared";
import { getCondition } from "@plugtechzm/shared";
import { WhatsAppAction } from "./WhatsAppAction";
import { formatZmw, getAvailabilityMessage, isNewArrival } from "./storefrontData";
import { rememberProductView } from "./storefrontStorage";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  isCompared: boolean;
  onCompare: (productId: string) => void;
};

export function ProductCard({ product, isCompared, onCompare }: ProductCardProps) {
  const condition = getCondition(product.conditionId);
  const message = `Hello PlugTechZM, I am interested in ${product.name} (${product.sku}) at ${formatZmw(product.price)}.`;
  const reviewLabel = `${product.rating.toFixed(1)} rating (${product.reviews} ${product.reviews === 1 ? "review" : "reviews"})`;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link className={styles.mediaLink} href={`/products/${product.id}`} onClick={() => rememberProductView(product.id)}>
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" />
        </Link>
        <div className={styles.badges}>
          <details className={styles.condition}>
            <summary style={{ background: condition.color }}>{condition.label}</summary>
            <p>{condition.customerMessage}</p>
          </details>
          {isNewArrival(product) ? <span>New</span> : null}
          {product.layby.available ? <span>Layby</span> : null}
        </div>
      </div>
      <div className={styles.body}>
        <div>
          <h3>
            <Link href={`/products/${product.id}`} onClick={() => rememberProductView(product.id)}>
              {product.name}
            </Link>
          </h3>
          <p className={styles.rating} aria-label={reviewLabel}>
            <span aria-hidden="true">{"★".repeat(Math.round(product.rating))}</span>
            <span>{product.rating.toFixed(1)} ({product.reviews})</span>
          </p>
        </div>
        <div className={styles.priceLine}>
          <strong>{formatZmw(product.price)}</strong>
          {product.oldPrice ? <span>{formatZmw(product.oldPrice)}</span> : null}
        </div>
        <p className={styles.availability}>{getAvailabilityMessage(product)}</p>
        <p className={styles.supporting}>{product.brand} | {product.warranty}</p>
        <div className={styles.actions}>
          <Link className={styles.primaryAction} href={`/products/${product.id}`} onClick={() => rememberProductView(product.id)}>
            Details
          </Link>
          <WhatsAppAction message={message} label="WhatsApp" />
          <button
            className={styles.compareAction}
            type="button"
            onClick={() => onCompare(product.id)}
            aria-label={`${isCompared ? "Remove from" : "Add to"} compare: ${product.name}`}
            aria-pressed={isCompared}
            title={isCompared ? "Remove from compare" : "Add to compare"}
          >
            <span aria-hidden="true">{isCompared ? "✓" : "+"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
