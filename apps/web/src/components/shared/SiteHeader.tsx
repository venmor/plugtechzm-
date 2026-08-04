import Link from "next/link";
import { WhatsAppAction } from "@/components/customer/WhatsAppAction";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.trustStrip}>
        <span>Zambia's Fast Tech Plug</span>
        <span>Condition explained before you buy</span>
        <span>Warranty notes in plain language</span>
        <span>Layby on selected devices</span>
      </div>
      <nav className={styles.nav} aria-label="Primary">
        <BrandLogo />
        <div className={styles.links}>
          <Link href="/#catalog">Products</Link>
          <Link href="/#guide-title">Buying guide</Link>
          <Link href="/#support-title">Warranty</Link>
          <Link href="/#branches-title">Branches</Link>
          <WhatsAppAction
            className={styles.whatsappButton}
            label="WhatsApp"
            message="Hello PlugTechZM, I would like help choosing an electronics deal."
          />
        </div>
      </nav>
    </header>
  );
}
