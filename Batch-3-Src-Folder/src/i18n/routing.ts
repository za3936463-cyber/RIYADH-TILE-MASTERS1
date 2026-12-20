import { defineRouting } from "next-intl/routing";

export const locales = ["en", "ar", "ur"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
});

export const localeConfig: Record<
  Locale,
  { name: string; nativeName: string; dir: "ltr" | "rtl"; code: string }
> = {
  en: { name: "English", nativeName: "English", dir: "ltr", code: "EN" },
  ar: { name: "Arabic", nativeName: "العربية", dir: "rtl", code: "AR" },
  ur: { name: "Urdu", nativeName: "اردو", dir: "rtl", code: "UR" },
};
