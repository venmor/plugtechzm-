import Link from "next/link";
import { categories } from "@plugtechzm/shared";
import { WhatsAppAction } from "@/components/customer/WhatsAppAction";
import { AnnouncementBar } from "./AnnouncementBar";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteHeader.module.css";

const featuredCategories = ["phones", "laptops", "gaming", "audio", "smart-watches", "accessories"];

export function SiteHeader() {
  const renderNavigationLinks = () => (
    <>
      <Link href="/#catalog">Products</Link>
      <Link href="/?tab=deals#catalog">Deals</Link>
      <Link href="/?tab=new#catalog">New arrivals</Link>
      <Link href="/?layby=1#catalog">Layby</Link>
      <WhatsAppAction
        className={styles.whatsappButton}
        label="WhatsApp"
        message="Hello PlugTechZM, I would like help choosing an electronics deal."
      />
    </>
  );

  return (
    <header className={styles.header}>
      <AnnouncementBar
        messages={[
          "Free Lusaka delivery on selected products",
          "Layby available on selected devices",
          "Inspected devices with warranty notes",
        ]}
      />
      <div className={styles.navShell} data-testid="storefront-sticky-header">
        <nav className={styles.nav} aria-label="Primary">
          <BrandLogo compact />
          <div className={styles.links}>
            {renderNavigationLinks()}
          </div>
          <details className={styles.menu}>
            <summary>Menu</summary>
            <div className={styles.menuLinks}>{renderNavigationLinks()}</div>
          </details>
        </nav>
        <form className={styles.search} action="/#catalog" role="search">
          <label htmlFor="site-search">Search PlugTechZM products</label>
          <input id="site-search" name="q" placeholder="Search iPhone, ThinkPad, headphones..." type="search" />
          <button type="submit">Search</button>
        </form>
      </div>
      <nav className={styles.categoryNav} aria-label="Shop by category">
        {categories
          .filter((category) => featuredCategories.includes(category.id))
          .map((category) => (
            <Link href={`/?category=${category.id}#catalog`} key={category.id}>
              {category.label.replace(" PCs", "")}
            </Link>
          ))}
      </nav>
    </header>
  );
}
