export const locales = ["en", "de", "fr", "nl", "es"] as const;
export const defaultLocale = "en";

export type Locale = (typeof locales)[number];
