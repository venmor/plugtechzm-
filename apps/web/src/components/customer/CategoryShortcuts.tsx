import Image from "next/image";
import Link from "next/link";
import type { Category, Product } from "@plugtechzm/shared";
import { getCategoryShortcuts } from "./storefrontData";
import styles from "./CategoryShortcuts.module.css";

type CategoryShortcutsProps = {
  categories: Category[];
  products: Product[];
};

export function CategoryShortcuts({ categories, products }: CategoryShortcutsProps) {
  const shortcuts = getCategoryShortcuts(categories, products);

  return (
    <section className={styles.section} aria-labelledby="category-title">
      <div className={styles.heading}>
        <p>Shop faster</p>
        <h2 id="category-title">Browse by category</h2>
      </div>
      <div className={styles.rail}>
        {shortcuts.map((category) => (
          <Link className={styles.card} href={category.href} key={category.id} style={{ background: category.tone }}>
            <span className={styles.media}>
              <Image src={category.image} alt="" fill priority sizes="160px" />
            </span>
            <span>
              <strong>{category.label}</strong>
              <small>{category.count ? `${category.count} listed` : "Ask for options"}</small>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
