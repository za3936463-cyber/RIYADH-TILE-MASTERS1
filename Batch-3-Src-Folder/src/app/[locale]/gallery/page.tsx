import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GalleryClient } from "@/components/GalleryClient";
import { BUSINESS_INFO } from "@/data/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("galleryTitle"),
    description: t("galleryDescription"),
    alternates: {
      canonical: `${BUSINESS_INFO.domain}/${locale}/gallery`,
      languages: {
        en: `${BUSINESS_INFO.domain}/en/gallery`,
        ar: `${BUSINESS_INFO.domain}/ar/gallery`,
        ur: `${BUSINESS_INFO.domain}/ur/gallery`,
      },
    },
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GalleryClient />;
}
