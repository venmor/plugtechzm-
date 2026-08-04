import type { Branch, Product } from "@plugtechzm/shared";
import styles from "./Panel.module.css";

type InventoryBoardProps = {
  products: Product[];
  branches: Branch[];
};

export function InventoryBoard({ products, branches }: InventoryBoardProps) {
  return (
    <section className={styles.panel} id="inventory">
      <div className={styles.panelHeader}>
        <div>
          <p>Inventory</p>
          <h2>Branch stock</h2>
        </div>
        <button type="button">Transfer stock</button>
      </div>
      <div className={styles.tableScroller}>
        <table>
          <thead>
            <tr>
              <th>Branch</th>
              <th>Units</th>
              <th>Reorder state</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((branch) => {
              const total = products.reduce((sum, product) => sum + Number(product.stock[branch.id] ?? 0), 0);
              return (
                <tr key={branch.id}>
                  <td>{branch.name}</td>
                  <td>{total}</td>
                  <td>{total < 4 ? "Reorder watch" : "Healthy"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
