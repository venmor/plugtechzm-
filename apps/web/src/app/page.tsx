import { branches, categories, conditions, faqs, getCustomerReviews, products } from "@plugtechzm/shared";
import { CategoryShortcuts } from "@/components/customer/CategoryShortcuts";
import { CommonQuestions } from "@/components/customer/CommonQuestions";
import { Hero } from "@/components/customer/Hero";
import { NewArrivalsPrompt } from "@/components/customer/NewArrivalsPrompt";
import { ProductExplorer } from "@/components/customer/ProductExplorer";
import { ProductRecommendations } from "@/components/customer/ProductRecommendations";
import { ProductSpotlights } from "@/components/customer/ProductSpotlights";
import { ReviewCarousel } from "@/components/customer/ReviewCarousel";
import { StorefrontAssurances } from "@/components/customer/StorefrontAssurances";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import styles from "./page.module.css";

type StorefrontPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

type CatalogTab = "all" | "featured" | "new" | "deals" | "top-rated";

const catalogTabs = new Set<CatalogTab>(["all", "featured", "new", "deals", "top-rated"]);

function getParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function StorefrontPage({ searchParams }: StorefrontPageProps) {
  const params = (await searchParams) ?? {};
  const query = getParam(params.q) ?? "";
  const categoryParam = getParam(params.category);
  const tabParam = getParam(params.tab);
  const initialCategoryId = categoryParam && categories.some((category) => category.id === categoryParam) ? categoryParam : "all";
  const initialTab = tabParam && catalogTabs.has(tabParam as CatalogTab)
    ? (tabParam as CatalogTab)
    : query || initialCategoryId !== "all"
      ? "all"
      : "featured";
  const initialLaybyOnly = getParam(params.layby) === "1" || getParam(params.layby) === "true";
  const reviews = getCustomerReviews();

  return (
    <>
      <a className="skip-link" href="#catalog">
        Skip to products
      </a>
      <SiteHeader />
      <main>
        <Hero products={products} />
        <CategoryShortcuts categories={categories} products={products} />
        <ProductRecommendations products={products} />
        <ProductExplorer
          products={products}
          categories={categories}
          conditions={conditions}
          initialQuery={query}
          initialCategoryId={initialCategoryId}
          initialTab={initialTab}
          initialLaybyOnly={initialLaybyOnly}
        />
        <ProductSpotlights products={products} />
        <ReviewCarousel reviews={reviews} />
        <StorefrontAssurances />
        <CommonQuestions faqs={faqs} conditions={conditions} />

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
        <NewArrivalsPrompt />
      </main>
      <SiteFooter />
    </>
  );
}
