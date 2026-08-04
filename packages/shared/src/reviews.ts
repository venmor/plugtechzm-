import { getProductById } from "./catalog";
import type { CustomerReview, CustomerReviewWithProduct } from "./types";

export const customerReviews: CustomerReview[] = [
  {
    id: "seed-review-iphone-14-pro-lusaka",
    displayName: "M.K.",
    city: "Lusaka",
    productId: "iphone-14-pro-256-uk-a",
    rating: 5,
    quote: "Battery health, warranty, and included accessories were explained before payment.",
    reviewedAt: "2026-07-28",
    verifiedPurchase: false,
    helpfulCount: 18,
    source: "seed-demo",
  },
  {
    id: "seed-review-thinkpad-kitwe",
    displayName: "C.M.",
    city: "Kitwe",
    productId: "lenovo-thinkpad-t14s-refurb",
    rating: 5,
    quote: "The layby terms were clear and the laptop condition matched the listing.",
    reviewedAt: "2026-07-11",
    verifiedPurchase: false,
    helpfulCount: 15,
    source: "seed-demo",
  },
  {
    id: "seed-review-watch-lusaka",
    displayName: "R.N.",
    city: "Lusaka",
    productId: "apple-watch-series-8-uk",
    rating: 4,
    quote: "Pairing, screen condition, and warranty were checked in front of me.",
    reviewedAt: "2026-06-19",
    verifiedPurchase: false,
    helpfulCount: 11,
    source: "seed-demo",
  },
  {
    id: "seed-review-sony-ndola",
    displayName: "T.B.",
    city: "Ndola",
    productId: "sony-wh1000xm5-refurb",
    rating: 5,
    quote: "The headphones were clean, tested, and ready to use when they arrived.",
    reviewedAt: "2026-05-24",
    verifiedPurchase: false,
    helpfulCount: 13,
    source: "seed-demo",
  },
  {
    id: "seed-review-camera-lusaka",
    displayName: "L.P.",
    city: "Lusaka",
    productId: "canon-eos-m50-ex-display",
    rating: 4,
    quote: "They showed the display wear and tested the lens before I committed.",
    reviewedAt: "2026-04-06",
    verifiedPurchase: false,
    helpfulCount: 9,
    source: "seed-demo",
  },
];

export function getCustomerReviews(limit = customerReviews.length): CustomerReviewWithProduct[] {
  const withProducts = customerReviews
    .map((review) => {
      const product = getProductById(review.productId);
      if (!product) return null;

      return {
        ...review,
        productName: product.name,
        productImage: product.image,
        productCategoryId: product.categoryId,
      };
    })
    .filter((review): review is CustomerReviewWithProduct => review !== null);

  const recentVerified = withProducts
    .filter((review) => review.verifiedPurchase)
    .toSorted((a, b) => Date.parse(b.reviewedAt) - Date.parse(a.reviewedAt));

  const olderHelpful = withProducts
    .filter((review) => !review.verifiedPurchase)
    .toSorted((a, b) => b.helpfulCount - a.helpfulCount || Date.parse(b.reviewedAt) - Date.parse(a.reviewedAt));

  const ordered = [...recentVerified, ...olderHelpful];
  return ordered.slice(0, limit);
}
