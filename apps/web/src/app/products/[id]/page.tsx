import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { branches, getCondition, getProductById, products } from "@plugtechzm/shared";
import { WhatsAppAction } from "@/components/customer/WhatsAppAction";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { LaybyEstimator } from "@/components/customer/LaybyEstimator";
import { ProductViewedTracker } from "@/components/customer/ProductViewedTracker";
import styles from "./product.module.css";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.name} from PlugTechZM. ${product.warranty}. Condition: ${getCondition(product.conditionId).label}.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const condition = getCondition(product.conditionId);
  const message = `Hello PlugTechZM, I am interested in ${product.name} (${product.sku}) at ZMW ${product.price.toLocaleString("en-ZM")}.`;

  return (
    <>
      <SiteHeader />
      <ProductViewedTracker productId={product.id} />
      <main className={styles.page}>
        <Link className={styles.backLink} href="/">Back to store</Link>
        <section className={styles.detail}>
          <div className={styles.media}>
            <Image src={product.image} alt={product.name} fill priority sizes="(max-width: 900px) 100vw, 48vw" />
          </div>
          <div className={styles.body}>
            <span className={styles.condition} style={{ background: condition.color }}>{condition.label}</span>
            <h1>{product.name}</h1>
            <p>{condition.customerMessage}</p>
            <details className={styles.conditionDetails}>
              <summary>Learn about this condition</summary>
              <p>{condition.inspectionNotes}</p>
              <span>{condition.warranty} warranty. {condition.returnPolicy}.</span>
            </details>
            <div className={styles.price}>ZMW {product.price.toLocaleString("en-ZM")}</div>
            <div className={styles.actions}>
              <WhatsAppAction message={message} label="WhatsApp inquiry" />
              <Link href="/#catalog">Compare another product</Link>
            </div>
            <div className={styles.infoGrid}>
              <div><strong>Warranty</strong><span>{product.warranty}</span></div>
              <div><strong>Supplier</strong><span>{product.supplier}</span></div>
              <div><strong>SKU</strong><span>{product.sku}</span></div>
              <div><strong>Availability</strong><span>{product.availability}</span></div>
            </div>
            <LaybyEstimator product={product} />
          </div>
        </section>

        <section className={styles.sections}>
          <article>
            <h2>Technical specifications</h2>
            <table>
              <tbody>
                {Object.entries(product.specs).map(([key, value]) => (
                  <tr key={key}>
                    <th>{key}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
          <article>
            <h2>Branch availability</h2>
            <table>
              <tbody>
                {branches.map((branch) => (
                  <tr key={branch.id}>
                    <th>{branch.name}</th>
                    <td>{product.stock[branch.id] ?? 0} units</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
          <article>
            <h2>Included</h2>
            <div className={styles.pills}>{product.included.map((item) => <span key={item}>{item}</span>)}</div>
          </article>
          <article>
            <h2>Inspection checklist</h2>
            <div className={styles.pills}>{product.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
          </article>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
