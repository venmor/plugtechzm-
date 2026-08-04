"use client";

import { useEffect } from "react";
import { rememberProductView } from "./storefrontStorage";

type ProductViewedTrackerProps = {
  productId: string;
};

export function ProductViewedTracker({ productId }: ProductViewedTrackerProps) {
  useEffect(() => {
    rememberProductView(productId);
  }, [productId]);

  return null;
}
