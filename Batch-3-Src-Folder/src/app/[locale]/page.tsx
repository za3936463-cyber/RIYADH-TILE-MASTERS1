import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomeClient } from "@/components/HomeClient";
import { BUSINESS_INFO } from "@/data/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("homeTitle"),
    description: t("homeDescription"),
    alternates: {
      canonical: `${BUSINESS_INFO.domain}/${locale}`,
      languages: {
        en: `${BUSINESS_INFO.domain}/en`,
        ar: `${BUSINESS_INFO.domain}/ar`,
        ur: `${BUSINESS_INFO.domain}/ur`,
      },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeClient />;
}
