import Image from "next/image";
import Link from "next/link";
import { brandConfig } from "@plugtechzm/shared";
import styles from "./BrandLogo.module.css";

type BrandLogoProps = {
  href?: string;
  compact?: boolean;
  className?: string;
};

export function BrandLogo({ href = "/", compact = false, className }: BrandLogoProps) {
  return (
    <Link className={[styles.brand, compact ? styles.compact : "", className ?? ""].join(" ")} href={href}>
      <span className={styles.logoMark} aria-hidden="true">
        <Image src="/plugtech2nd.png" alt="" fill sizes="56px" />
      </span>
      <span>
        <strong>{brandConfig.name}</strong>
        {!compact ? <small>{brandConfig.tagline}</small> : null}
      </span>
    </Link>
  );
}
