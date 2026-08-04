"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Product } from "@plugtechzm/shared";
import { brandConfig, getCategory, getCondition } from "@plugtechzm/shared";
import { WhatsAppAction } from "./WhatsAppAction";
import { formatZmw, getHeroProducts } from "./storefrontData";
import styles from "./Hero.module.css";

type HeroProps = {
  products: Product[];
};

export function Hero({ products }: HeroProps) {
  const campaigns = useMemo(() => getHeroProducts(products), [products]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const activeProduct = campaigns[activeIndex] ?? products[0];
  const condition = getCondition(activeProduct.conditionId);
  const category = getCategory(activeProduct.categoryId);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setReducedMotion(mediaQuery.matches);

    syncMotionPreference();
    mediaQuery.addEventListener("change", syncMotionPreference);
    return () => mediaQuery.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    if (campaigns.length < 2 || paused || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % campaigns.length);
    }, 8000);

    return () => window.clearInterval(timer);
  }, [campaigns.length, paused, reducedMotion]);

  const discount = activeProduct.oldPrice ? activeProduct.oldPrice - activeProduct.price : 0;

  return (
    <section
      className={styles.hero}
      aria-labelledby="hero-title"
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.content}>
        <p className={styles.eyebrow}>{brandConfig.tagline}</p>
        <h1 id="hero-title">Upgrade to {activeProduct.name}</h1>
        <p className={styles.priceLine}>
          <strong>{formatZmw(activeProduct.price)}</strong>
          {activeProduct.oldPrice ? <span>{formatZmw(activeProduct.oldPrice)}</span> : null}
        </p>
        <p className={styles.copy}>{condition.label} with {activeProduct.warranty}. {discount > 0 ? `Save ${formatZmw(discount)} versus the previous listing.` : activeProduct.availability}</p>
        <div className={styles.actions}>
          <Link className={styles.primaryButton} href={`/?category=${activeProduct.categoryId}#catalog`}>
            Shop {category.label.replace(" PCs", "")}
          </Link>
          <Link className={styles.secondaryButton} href={`/products/${activeProduct.id}`}>
            View details
          </Link>
          <WhatsAppAction
            className={styles.whatsappButton}
            label="WhatsApp"
            message={`Hello PlugTechZM, I am interested in ${activeProduct.name} (${activeProduct.sku}) at ${formatZmw(activeProduct.price)}.`}
          />
        </div>
        {campaigns.length > 1 ? (
          <div className={styles.controls} aria-label="Featured product campaigns">
            {campaigns.map((product, index) => (
              <button
                aria-label={`Show ${product.name}`}
                aria-pressed={activeIndex === index}
                key={product.id}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            ))}
          </div>
        ) : null}
      </div>
      <div className={styles.media}>
        <Image src={activeProduct.image} alt={activeProduct.name} fill priority sizes="(max-width: 900px) 100vw, 43vw" />
        <div className={styles.brandMark} aria-hidden="true">
          <Image src="/plugtech2nd.png" alt="" fill sizes="88px" />
        </div>
      </div>
    </section>
  );
}
