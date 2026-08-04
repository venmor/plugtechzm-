import { branches, categories, conditions, faqs, products, testimonials } from "@plugtechzm/shared";
import { CustomerGuide } from "@/components/customer/CustomerGuide";
import { Hero } from "@/components/customer/Hero";
import { ProductExplorer } from "@/components/customer/ProductExplorer";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import styles from "./page.module.css";

export default function StorefrontPage() {
  return (
    <>
      <a className="skip-link" href="#catalog">
        Skip to products
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <section className={styles.trustBand} aria-label="Why customers trust PlugTechZM">
          <article>
            <strong>Transparent condition labels</strong>
            <span>Every visible grade includes warranty, return, and inspection notes.</span>
          </article>
          <article>
            <strong>Branch-ready inventory</strong>
            <span>Availability is shown by Lusaka, Kitwe, Ndola, and warehouse stock.</span>
          </article>
          <article>
            <strong>Layby clarity</strong>
            <span>Deposit, monthly split, and due dates are clear before inquiry.</span>
          </article>
          <article>
            <strong>Safer buying</strong>
            <span>Serial tracking, invoices, supplier records, and audit trails are built into the roadmap.</span>
          </article>
        </section>

        <CustomerGuide conditions={conditions} />

        <ProductExplorer products={products} categories={categories} conditions={conditions} branches={branches} />

        <section className={styles.marketSections} aria-label="Marketplace highlights">
          <div>
            <div className={styles.sectionHeading}>
              <p>Deals</p>
              <h2>Best offers</h2>
            </div>
            <div className={styles.miniList}>
              {products
                .toSorted((a, b) => a.dealRank - b.dealRank)
                .slice(0, 4)
                .map((product) => (
                  <a href={`/products/${product.id}`} key={product.id}>
                    <strong>{product.name}</strong>
                    <span>ZMW {product.price.toLocaleString("en-ZM")} | {product.brand}</span>
                  </a>
                ))}
            </div>
          </div>
          <div>
            <div className={styles.sectionHeading}>
              <p>Latest</p>
              <h2>New arrivals</h2>
            </div>
            <div className={styles.miniList}>
              {products
                .toSorted((a, b) => a.arrivalRank - b.arrivalRank)
                .slice(0, 4)
                .map((product) => (
                  <a href={`/products/${product.id}`} key={product.id}>
                    <strong>{product.name}</strong>
                    <span>{product.availability} | {product.warranty}</span>
                  </a>
                ))}
            </div>
          </div>
          <div>
            <div className={styles.sectionHeading}>
              <p>Customer proof</p>
              <h2>Buying with confidence</h2>
            </div>
            <div className={styles.reviewList}>
              {testimonials.map((review) => (
                <blockquote key={review.name}>
                  <p>"{review.quote}"</p>
                  <footer>{review.name}, {review.city}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.support} aria-labelledby="support-title">
          <div className={styles.sectionHeading}>
            <p>Warranty and delivery</p>
            <h2 id="support-title">Common questions</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.branches} aria-labelledby="branches-title">
          <div className={styles.sectionHeading}>
            <p>Pickup and delivery</p>
            <h2 id="branches-title">Branch coverage</h2>
          </div>
          <div className={styles.branchGrid}>
            {branches
              .filter((branch) => branch.id !== "warehouse")
              .map((branch) => (
                <article key={branch.id}>
                  <h3>{branch.name}</h3>
                  <p>{branch.coverage}</p>
                  <span>{branch.hours}</span>
                </article>
              ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
