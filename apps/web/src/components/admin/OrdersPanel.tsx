import styles from "./Panel.module.css";

type OrdersPanelProps = {
  orders: readonly {
    reference: string;
    customer: string;
    channel: string;
    status: string;
    total: number;
    owner: string;
  }[];
};

export function OrdersPanel({ orders }: OrdersPanelProps) {
  return (
    <section className={styles.panel} id="layby">
      <div className={styles.panelHeader}>
        <div>
          <p>Orders</p>
          <h2>WhatsApp and layby workflow</h2>
        </div>
        <button type="button">Create order</button>
      </div>
      <div className={styles.tableScroller}>
        <table>
          <thead>
            <tr>
              <th>Reference</th>
              <th>Channel</th>
              <th>Status</th>
              <th>Total</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.reference}>
                <td>{order.reference}</td>
                <td>{order.channel}</td>
                <td>{order.status}</td>
                <td>ZMW {order.total.toLocaleString("en-ZM")}</td>
                <td>{order.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
