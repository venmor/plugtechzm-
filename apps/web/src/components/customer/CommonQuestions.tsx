import type { Faq, ProductCondition } from "@plugtechzm/shared";
import styles from "./CommonQuestions.module.css";

type CommonQuestionsProps = {
  faqs: Faq[];
  conditions: ProductCondition[];
};

export function CommonQuestions({ faqs, conditions }: CommonQuestionsProps) {
  return (
    <section className={styles.section} aria-labelledby="support-title">
      <div className={styles.heading}>
        <p>Plain answers</p>
        <h2 id="support-title">Common questions</h2>
      </div>
      <div className={styles.grid}>
        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
        <aside className={styles.conditions} aria-label="Condition grade summary">
          <h3>Condition grades</h3>
          {conditions.map((condition) => (
            <details key={condition.id}>
              <summary>
                <span style={{ background: condition.color }} />
                {condition.label}
              </summary>
              <p>{condition.customerMessage}</p>
              <small>{condition.warranty} warranty. {condition.returnPolicy}.</small>
            </details>
          ))}
        </aside>
      </div>
    </section>
  );
}
