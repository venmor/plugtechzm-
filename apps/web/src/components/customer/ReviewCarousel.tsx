"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CustomerReviewWithProduct } from "@plugtechzm/shared";
import styles from "./ReviewCarousel.module.css";

type ReviewCarouselProps = {
  reviews: CustomerReviewWithProduct[];
};

export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setReducedMotion(mediaQuery.matches);

    syncMotionPreference();
    mediaQuery.addEventListener("change", syncMotionPreference);
    return () => mediaQuery.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || reviews.length < 2) return;

    const timer = window.setInterval(() => {
      goTo((activeIndex + 1) % reviews.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [activeIndex, paused, reducedMotion, reviews.length]);

  function goTo(index: number) {
    const nextIndex = (index + reviews.length) % reviews.length;
    setActiveIndex(nextIndex);
    const card = railRef.current?.children.item(nextIndex);
    card?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest", inline: "start" });
  }

  function syncActiveFromScroll() {
    const rail = railRef.current;
    const firstCard = rail?.children.item(0) as HTMLElement | null;
    if (!rail || !firstCard) return;
    const step = firstCard.offsetWidth + 14;
    setActiveIndex(Math.max(0, Math.min(reviews.length - 1, Math.round(rail.scrollLeft / step))));
  }

  if (!reviews.length) return null;

  return (
    <section
      className={styles.section}
      aria-labelledby="reviews-title"
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={() => setPaused(true)}
    >
      <div className={styles.heading}>
        <p>Customer feedback</p>
        <h2 id="reviews-title">Reviews from PlugTechZM buyers</h2>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous review">
          Prev
        </button>
        <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next review">
          Next
        </button>
      </div>
      <div className={styles.rail} ref={railRef} onScroll={syncActiveFromScroll} aria-label="Customer reviews">
        {reviews.map((review) => (
          <article className={styles.card} key={review.id}>
            <div className={styles.media}>
              <Image src={review.productImage} alt="" fill sizes="96px" />
            </div>
            <div className={styles.body}>
              <div className={styles.meta}>
                <strong>{review.displayName}</strong>
                <span>{review.city}</span>
              </div>
              <div className={styles.stars} aria-label={`${review.rating} out of 5 stars`}>
                {"★".repeat(review.rating)}
                {"☆".repeat(Math.max(0, 5 - review.rating))}
              </div>
              <blockquote>{review.quote}</blockquote>
              <footer>
                <span>{review.productName}</span>
                <span>{formatReviewDate(review.reviewedAt)}</span>
              </footer>
              <span className={review.verifiedPurchase ? styles.verified : styles.demo}>
                {review.verifiedPurchase ? "Verified purchase" : "Demo review data"}
              </span>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.dots} aria-label="Review position">
        {reviews.map((review, index) => (
          <button
            aria-label={`Show review ${index + 1}`}
            aria-pressed={activeIndex === index}
            key={`${review.id}-dot`}
            onClick={() => goTo(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}

function formatReviewDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${monthNames[(month ?? 1) - 1]} ${day}, ${year}`;
}
