import Image from "next/image";
import Link from "next/link";
import type { Product } from "@plugtechzm/shared";
import { getDealProducts, getPopularProducts, formatZmw, getAvailabilityMessage } from "./storefrontData";
import styles from "./ProductSpotlights.module.css";

type ProductSpotlightsProps = {
  products: Product[];
};

export function ProductSpotlights({ products }: ProductSpotlightsProps) {
  const deals = getDealProducts(products, 4);
  const popularProducts = getPopularProducts(products, 4);

  return (
    <section className={styles.section} aria-label="Deals and popular products">
      <ProductList eyebrow="Deals" title="Price drops from listed products" products={deals} />
      <ProductList eyebrow="Popular" title="Most reviewed catalogue items" products={popularProducts} />
    </section>
  );
}

function ProductList({ eyebrow, title, products }: { eyebrow: string; title: string; products: Product[] }) {
  return (
    <div className={styles.panel}>
      <div className={styles.heading}>
        <p>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className={styles.list}>
        {products.map((product) => (
          <Link href={`/products/${product.id}`} key={`${eyebrow}-${product.id}`} className={styles.item}>
            <span className={styles.media}>
              <Image src={product.image} alt="" fill sizes="84px" />
            </span>
            <span className={styles.copy}>
              <strong>{product.name}</strong>
              <small>{getAvailabilityMessage(product)}</small>
            </span>
            <span className={styles.price}>
              <strong>{formatZmw(product.price)}</strong>
              {product.oldPrice ? <small>{formatZmw(product.oldPrice)}</small> : null}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
