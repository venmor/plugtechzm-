import type { Product, ProductCondition } from "@plugtechzm/shared";
import styles from "./Panel.module.css";

type ProductAdminTableProps = {
  products: Product[];
  conditions: ProductCondition[];
};

export function ProductAdminTable({ products, conditions }: ProductAdminTableProps) {
  const conditionMap = new Map(conditions.map((condition) => [condition.id, condition.label]));

  return (
    <section className={styles.panel} id="products">
      <div className={styles.panelHeader}>
        <div>
          <p>Catalog</p>
          <h2>Product CRUD queue</h2>
        </div>
        <button type="button">New product</button>
      </div>
      <div className={styles.tableScroller}>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Condition</th>
              <th>Price</th>
              <th>Margin</th>
            </tr>
          </thead>
          <tbody>
            {products.slice(0, 7).map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.sku}</td>
                <td>{conditionMap.get(product.conditionId)}</td>
                <td>ZMW {product.price.toLocaleString("en-ZM")}</td>
                <td>{Math.round(((product.price - product.costPrice) / product.price) * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
