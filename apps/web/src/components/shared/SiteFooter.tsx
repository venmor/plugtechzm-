import Link from "next/link";
import { brandConfig } from "@plugtechzm/shared";
import { WhatsAppAction, PublicEmailLink } from "@/components/customer/WhatsAppAction";
import { BrandLogo } from "./BrandLogo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div>
        <BrandLogo />
        <p>{brandConfig.tagline}. Trusted electronics marketplace for Zambia.</p>
      </div>
      <div>
        <strong>Shop</strong>
        <Link href="/#catalog">Products</Link>
        <Link href="/#guide-title">Buying guide</Link>
        <Link href="/#branches-title">Branches</Link>
      </div>
      <div>
        <strong>Help</strong>
        <Link href="/#support-title">Warranty</Link>
        <Link href="/#guide-title">Condition grades</Link>
        <Link href="/#guide-title">Layby meaning</Link>
      </div>
      <div>
        <strong>Talk to us</strong>
        <WhatsAppAction label="WhatsApp" message="Hello PlugTechZM, I would like help with an electronics purchase." />
        <PublicEmailLink />
      </div>
    </footer>
  );
}
