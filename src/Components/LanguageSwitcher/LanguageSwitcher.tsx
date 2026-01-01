"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales } from "@/i18n/config";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const currentPath = pathname.split("/").slice(2).join("/");

  return (
    <select onChange={(e) => router.push(`/${e.target.value}/${currentPath}`)}>
      {locales.map((locale) => (
        <option key={locale} value={locale}>
          {locale.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
