import Image from "next/image";
import { brandConfig } from "@plugtechzm/shared";
import { WhatsAppAction } from "./WhatsAppAction";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.brandVisual} aria-hidden="true">
        <Image src="/plugtech2nd.png" alt="" fill priority sizes="(max-width: 900px) 80vw, 420px" />
      </div>
      <div className={styles.content}>
        <p className={styles.eyebrow}>{brandConfig.tagline}</p>
        <h1 id="hero-title">PlugTechZM Electronics Marketplace</h1>
        <p className={styles.copy}>
          Phones, laptops, gadgets, accessories, and carefully checked pre-owned electronics with clear condition notes, warranty guidance, and layby options.
        </p>
        <div className={styles.actions}>
          <a className={styles.primaryButton} href="#catalog">Shop inspected deals</a>
          <WhatsAppAction
            className={styles.secondaryButton}
            label="WhatsApp"
            message="Hello PlugTechZM, I would like help choosing an electronics deal."
          />
        </div>
        <dl className={styles.metrics} aria-label="Marketplace trust metrics">
          <div>
            <dt>24h</dt>
            <dd>target response time</dd>
          </div>
          <div>
            <dt>3+</dt>
            <dd>condition checks</dd>
          </div>
          <div>
            <dt>90d</dt>
            <dd>minimum warranty on selected stock</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
