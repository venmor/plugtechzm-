import Image from "next/image";
import Link from "next/link";
import type { Branch, Product } from "@plugtechzm/shared";
import { getCondition } from "@plugtechzm/shared";
import { WhatsAppAction } from "./WhatsAppAction";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  branches: Branch[];
  isCompared: boolean;
  onCompare: (productId: string) => void;
};

export function ProductCard({ product, branches, isCompared, onCompare }: ProductCardProps) {
  const condition = getCondition(product.conditionId);
  const message = `Hello PlugTechZM, I am interested in ${product.name} (${product.sku}) at ZMW ${product.price.toLocaleString("en-ZM")}.`;

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" />
        <div className={styles.badges}>
          <span style={{ background: condition.color }}>{condition.label}</span>
          {product.layby.available ? <span>Layby</span> : null}
        </div>
      </div>
      <div className={styles.body}>
        <div>
          <h3>{product.name}</h3>
          <p>{product.brand} | Rating {product.rating} ({product.reviews})</p>
        </div>
        <div className={styles.priceLine}>
          <strong>ZMW {product.price.toLocaleString("en-ZM")}</strong>
          {product.oldPrice ? <span>ZMW {product.oldPrice.toLocaleString("en-ZM")}</span> : null}
        </div>
        <div className={styles.specs}>
          {Object.entries(product.specs)
            .slice(0, 3)
            .map(([key, value]) => (
              <span key={key}>{key}: {value}</span>
            ))}
        </div>
        <div className={styles.stock}>
          {branches
            .filter((branch) => branch.id !== "warehouse")
            .map((branch) => (
              <span key={branch.id}>{branch.city}: {product.stock[branch.id] ?? 0}</span>
            ))}
        </div>
        <div className={styles.actions}>
          <Link href={`/products/${product.id}`}>Details</Link>
          <WhatsAppAction message={message} label="WhatsApp" />
          <button type="button" onClick={() => onCompare(product.id)} aria-pressed={isCompared}>
            {isCompared ? "Compared" : "Compare"}
          </button>
        </div>
      </div>
    </article>
  );
}
