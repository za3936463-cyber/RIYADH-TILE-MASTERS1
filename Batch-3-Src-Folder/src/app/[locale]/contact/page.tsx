import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactClient } from "@/components/ContactClient";
import { BUSINESS_INFO } from "@/data/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("contactTitle"),
    description: t("contactDescription"),
    alternates: {
      canonical: `${BUSINESS_INFO.domain}/${locale}/contact`,
      languages: {
        en: `${BUSINESS_INFO.domain}/en/contact`,
        ar: `${BUSINESS_INFO.domain}/ar/contact`,
        ur: `${BUSINESS_INFO.domain}/ur/contact`,
      },
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ContactClient />;
}
