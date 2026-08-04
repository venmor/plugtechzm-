import type { ProductCondition } from "@plugtechzm/shared";
import styles from "./CustomerGuide.module.css";

type CustomerGuideProps = {
  conditions: ProductCondition[];
};

const buyingTerms = [
  {
    term: "Layby",
    meaning: "You reserve an item with a deposit, then finish paying in agreed monthly parts before collection or delivery.",
  },
  {
    term: "IMEI or serial check",
    meaning: "A device identity check that helps confirm the phone, laptop, or gadget matches its records before sale.",
  },
  {
    term: "Warranty",
    meaning: "The period where covered faults can be checked and handled after purchase. Each product shows its own warranty note.",
  },
  {
    term: "Reserved",
    meaning: "Someone has asked us to hold the item. You can still ask on WhatsApp in case the reservation expires.",
  },
  {
    term: "Refurbished",
    meaning: "Previously owned stock that has been cleaned, checked, and prepared for resale with the condition shown upfront.",
  },
  {
    term: "Branch stock",
    meaning: "How many units are available at each pickup location. Warehouse stock may need transfer time before collection.",
  },
];

export function CustomerGuide({ conditions }: CustomerGuideProps) {
  return (
    <section className={styles.guide} aria-labelledby="guide-title" id="guide">
      <div className={styles.heading}>
        <p>Plain language guide</p>
        <h2 id="guide-title">Know what the words mean before you buy</h2>
      </div>
      <div className={styles.grid}>
        {buyingTerms.map((item) => (
          <article key={item.term}>
            <h3>{item.term}</h3>
            <p>{item.meaning}</p>
          </article>
        ))}
      </div>
      <div className={styles.conditionStrip} aria-label="Condition grade meanings">
        {conditions.map((condition) => (
          <article key={condition.id}>
            <span style={{ background: condition.color }}>{condition.label}</span>
            <p>{condition.customerMessage}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
