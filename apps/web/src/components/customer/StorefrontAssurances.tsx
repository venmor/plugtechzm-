import styles from "./StorefrontAssurances.module.css";

const assurances = [
  { title: "Inspected before sale", copy: "Condition and core-function checks are attached to each product grade." },
  { title: "Warranty included", copy: "Warranty length is listed on product pages and tied to the condition." },
  { title: "Secure WhatsApp enquiry", copy: "Start a private product inquiry from any key shopping point." },
  { title: "Layby on selected devices", copy: "Eligible products show deposit and payment-period details before you ask." },
];

export function StorefrontAssurances() {
  return (
    <section className={styles.section} aria-label="Shopping assurances">
      {assurances.map((item) => (
        <article key={item.title}>
          <strong>{item.title}</strong>
          <span>{item.copy}</span>
        </article>
      ))}
    </section>
  );
}
