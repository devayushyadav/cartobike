"use client";

import { useTranslations } from "next-intl";
import styles from "./Footer.module.css";

export default function Footer() {
  const t = useTranslations("footer");
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3>CartoBike</h3>
          <p>{t("description")}</p>
        </div>
        <div className={styles.section}>
          <h4>{t("links")}</h4>
          <ul className={styles.linkList}>
            <li><a href="#">{t("privacy")}</a></li>
            <li><a href="#">{t("terms")}</a></li>
            <li><a href="#">{t("contact")}</a></li>
          </ul>
        </div>
        <div className={styles.section}>
          <h4>{t("social")}</h4>
          <div className={styles.socialLinks}>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Twitter">TW</a>
            <a href="#" aria-label="Instagram">IG</a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>&copy; {currentYear} CartoBike. {t("rights")}</p>
      </div>
    </footer>
  );
}
