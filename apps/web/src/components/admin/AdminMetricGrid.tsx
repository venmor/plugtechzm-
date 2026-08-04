import type { DashboardMetric } from "@plugtechzm/shared";
import styles from "./AdminMetricGrid.module.css";

type AdminMetricGridProps = {
  metrics: DashboardMetric[];
};

export function AdminMetricGrid({ metrics }: AdminMetricGridProps) {
  return (
    <section className={styles.grid} aria-label="Business metrics">
      {metrics.map((metric) => (
        <article key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
          <small>{metric.trend}</small>
        </article>
      ))}
    </section>
  );
}
