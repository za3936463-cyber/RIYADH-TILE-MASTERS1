import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { RevealOnScroll, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import { SITE_IMAGES } from "@/data/image-inventory";
import { BUSINESS_INFO } from "@/data/site-config";
import { CheckCircle2, Target, Eye, Compass } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("aboutTitle"),
    description: t("aboutDescription"),
    alternates: {
      canonical: `${BUSINESS_INFO.domain}/${locale}/about`,
      languages: {
        en: `${BUSINESS_INFO.domain}/en/about`,
        ar: `${BUSINESS_INFO.domain}/ar/about`,
        ur: `${BUSINESS_INFO.domain}/ur/about`,
      },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tAbout = await getTranslations({ locale, namespace: "about" });
  const tHome = await getTranslations({ locale, namespace: "home" });

  const qualityPoints = tAbout.raw("qualityPoints") as string[];
  const processSteps = tHome.raw("processSteps") as Array<{
    num: string;
    title: string;
    desc: string;
  }>;

  return (
    <>
      <PageHero
        imageSrc={SITE_IMAGES.about.hero}
        imageAlt={tAbout("heroTitle")}
        eyebrow={tAbout("heroEyebrow")}
        title={tAbout("heroTitle")}
        description={tAbout("heroDesc")}
      />

      {/* Who We Are & Quality Craftsmanship */}
      <section className="py-20 sm:py-28 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <RevealOnScroll className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2B]">
                {tAbout("whoTitle")}
              </h2>
              <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
                {tAbout("whoDesc")}
              </p>

              <div className="pt-4 border-t border-[#E9E9E6]">
                <h3 className="font-display text-2xl font-bold text-[#172B40] mb-4">
                  {tAbout("qualityTitle")}
                </h3>
                <ul className="space-y-3">
                  {qualityPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[#4A5568]">
                      <CheckCircle2 className="w-5 h-5 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.12} className="lg:col-span-6">
              <div
                data-cursor="view"
                className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-[#D8C6A5]/50"
              >
                <Image
                  src={SITE_IMAGES.about.craftsmanship}
                  alt={tAbout("qualityTitle")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Approach */}
      <section className="py-20 bg-[#172B40] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem>
              <div className="h-full rounded-2xl border border-[#C9A45C]/30 bg-[#101D2B]/70 p-8">
                <Target className="w-8 h-8 text-[#C9A45C]" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl font-bold">
                  {tAbout("missionTitle")}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#D8C6A5]/90 leading-relaxed">
                  {tAbout("missionDesc")}
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-[#C9A45C]/30 bg-[#101D2B]/70 p-8">
                <Eye className="w-8 h-8 text-[#C9A45C]" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl font-bold">
                  {tAbout("visionTitle")}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#D8C6A5]/90 leading-relaxed">
                  {tAbout("visionDesc")}
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full rounded-2xl border border-[#C9A45C]/30 bg-[#101D2B]/70 p-8">
                <Compass className="w-8 h-8 text-[#C9A45C]" aria-hidden="true" />
                <h2 className="mt-5 font-display text-2xl font-bold">
                  {tAbout("approachTitle")}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#D8C6A5]/90 leading-relaxed">
                  {tAbout("approachDesc")}
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Residential & Commercial Work */}
      <section className="py-20 sm:py-28 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <RevealOnScroll className="lg:col-span-6 order-2 lg:order-1">
              <div
                data-cursor="view"
                className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-[#D8C6A5]/50"
              >
                <Image
                  src={SITE_IMAGES.about.residentialCommercial}
                  alt={tAbout("resComTitle")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.12} className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2B]">
                {tAbout("resComTitle")}
              </h2>
              <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
                {tAbout("resComDesc")}
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Professional Process */}
      <section className="py-20 bg-[#E9E9E6]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              {tHome("processEyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#101D2B]">
              {tHome("processTitle")}
            </h2>
          </RevealOnScroll>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((step) => (
              <StaggerItem key={step.num}>
                <div className="h-full rounded-2xl border border-[#D8C6A5]/60 bg-white p-6 shadow-sm">
                  <span className="font-display text-3xl font-bold text-[#C9A45C]">
                    {step.num}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#101D2B]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CtaBanner title={tAbout("ctaTitle")} description={tAbout("ctaDesc")} />
    </>
  );
}
