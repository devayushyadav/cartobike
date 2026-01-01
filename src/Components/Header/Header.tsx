"use client";

import { useTranslations } from "next-intl";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import styles from "./Header.module.css";

export default function Header() {
  const t = useTranslations("nav");

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>CartoBike</h1>
        </div>
        <nav className={styles.nav}>
          <a href="#" className={styles.navLink}>
            {t("home")}
          </a>
          <a href="#" className={styles.navLink}>
            {t("about")}
          </a>
        </nav>
        <div className={styles.languageSwitcher}>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
