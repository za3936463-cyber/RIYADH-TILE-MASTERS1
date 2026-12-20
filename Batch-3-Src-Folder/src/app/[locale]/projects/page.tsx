import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectsClient } from "@/components/ProjectsClient";
import { BUSINESS_INFO } from "@/data/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("projectsTitle"),
    description: t("projectsDescription"),
    alternates: {
      canonical: `${BUSINESS_INFO.domain}/${locale}/projects`,
      languages: {
        en: `${BUSINESS_INFO.domain}/en/projects`,
        ar: `${BUSINESS_INFO.domain}/ar/projects`,
        ur: `${BUSINESS_INFO.domain}/ur/projects`,
      },
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ProjectsClient />;
}
