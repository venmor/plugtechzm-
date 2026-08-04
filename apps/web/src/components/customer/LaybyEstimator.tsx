"use client";

import { useMemo, useState } from "react";
import type { Product } from "@plugtechzm/shared";
import styles from "./LaybyEstimator.module.css";

type LaybyEstimatorProps = {
  product: Product;
};

export function LaybyEstimator({ product }: LaybyEstimatorProps) {
  const [depositPercent, setDepositPercent] = useState(Math.round(product.layby.depositRate * 100));
  const [months, setMonths] = useState(product.layby.months);

  const estimate = useMemo(() => {
    const deposit = Math.round(product.price * (depositPercent / 100));
    const balance = product.price - deposit;
    const monthly = Math.ceil(balance / months);
    return { deposit, balance, monthly };
  }, [depositPercent, months, product.price]);

  if (!product.layby.available) {
    return (
      <div className={styles.box}>
        <strong>Layby status</strong>
        <span>This item is not currently layby-enabled.</span>
      </div>
    );
  }

  return (
    <div className={styles.box}>
      <strong>Layby available</strong>
      <div className={styles.controls}>
        <label>
          Deposit: {depositPercent}%
          <input min="20" max="70" step="5" type="range" value={depositPercent} onChange={(event) => setDepositPercent(Number(event.target.value))} />
        </label>
        <label>
          Months
          <select value={months} onChange={(event) => setMonths(Number(event.target.value))}>
            <option value="2">2 months</option>
            <option value="3">3 months</option>
            <option value="4">4 months</option>
          </select>
        </label>
      </div>
      <span>
        Deposit ZMW {estimate.deposit.toLocaleString("en-ZM")} | {months} payments of ZMW {estimate.monthly.toLocaleString("en-ZM")} | balance ZMW {estimate.balance.toLocaleString("en-ZM")}
      </span>
    </div>
  );
}
