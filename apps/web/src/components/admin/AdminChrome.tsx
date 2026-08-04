import Link from "next/link";
import { BrandLogo } from "@/components/shared/BrandLogo";
import styles from "./AdminChrome.module.css";

export function AdminHeader() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Admin">
        <BrandLogo href="/admin" compact />
        <div className={styles.links}>
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin#inventory">Inventory</Link>
          <Link href="/admin#settings">Settings</Link>
          <Link href="/">View storefront</Link>
        </div>
      </nav>
    </header>
  );
}

export function AdminFooter() {
  return (
    <footer className={styles.footer}>
      <span>PlugTechZM management console</span>
      <Link href="/">Return to customer storefront</Link>
    </footer>
  );
}
