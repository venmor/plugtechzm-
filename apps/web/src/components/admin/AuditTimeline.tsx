import styles from "./Panel.module.css";

type AuditTimelineProps = {
  events: readonly {
    action: string;
    actor: string;
    entity: string;
    createdAt: string;
  }[];
};

export function AuditTimeline({ events }: AuditTimelineProps) {
  return (
    <section className={styles.panel} id="audit">
      <div className={styles.panelHeader}>
        <div>
          <p>Security</p>
          <h2>Audit trail</h2>
        </div>
        <button type="button">Export CSV</button>
      </div>
      <div className={styles.auditList}>
        {events.map((event) => (
          <article key={`${event.action}-${event.createdAt}`}>
            <strong>{event.action}</strong>
            <span>{event.entity}</span>
            <small>{event.actor} | {new Date(event.createdAt).toLocaleString("en-ZM")}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
