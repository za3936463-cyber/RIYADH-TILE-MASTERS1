import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqAccordion, FaqItem } from "@/components/FaqAccordion";
import { RevealOnScroll } from "@/components/MotionPrimitives";
import { SITE_IMAGES } from "@/data/image-inventory";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ArrowUpRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("bathroomTitle"),
    description: t("bathroomDescription"),
    alternates: {
      canonical: `${BUSINESS_INFO.domain}/${locale}/bathroom-renovation`,
      languages: {
        en: `${BUSINESS_INFO.domain}/en/bathroom-renovation`,
        ar: `${BUSINESS_INFO.domain}/ar/bathroom-renovation`,
        ur: `${BUSINESS_INFO.domain}/ur/bathroom-renovation`,
      },
    },
  };
}

export default async function BathroomRenovationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "bathroomPage" });
  const tHome = await getTranslations({ locale, namespace: "home" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const processSteps = tHome.raw("processSteps") as Array<{
    num: string;
    title: string;
    desc: string;
  }>;
  const faqs = t.raw("faqs") as FaqItem[];

  const waUrl = buildWhatsAppUrl(`${tCommon("waDefaultMsg")} (${t("heroTitle")})`);

  const sections = [
    {
      id: "bathroom-tiling",
      title: t("bathTileTitle"),
      desc: t("bathTileDesc"),
      image: SITE_IMAGES.bathroomRenovationPage.bathroomTile,
      reversed: false,
    },
    {
      id: "shower-renovation",
      title: t("showerTitle"),
      desc: t("showerDesc"),
      image: SITE_IMAGES.bathroomRenovationPage.showerArea,
      reversed: true,
    },
    {
      id: "marble-details",
      title: t("marbleTitle"),
      desc: t("marbleDesc"),
      image: SITE_IMAGES.bathroomRenovationPage.marbleDetails,
      reversed: false,
    },
    {
      id: "residential-commercial",
      title: t("resComTitle"),
      desc: t("resComDesc"),
      image: SITE_IMAGES.bathroomRenovationPage.residentialCommercial,
      reversed: true,
    },
  ];

  return (
    <>
      <PageHero
        imageSrc={SITE_IMAGES.bathroomRenovationPage.hero}
        imageAlt={t("heroTitle")}
        eyebrow={t("heroEyebrow")}
        title={t("heroTitle")}
        description={t("heroDesc")}
      >
        <Link
          href="/contact#quote-form"
          className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-6 py-3 text-sm font-semibold text-[#101D2B] hover:bg-[#DFC286] transition-colors"
        >
          <span>{tCommon("getQuote")}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#0B1926] hover:bg-[#1EBE5D] transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>{tCommon("whatsappUs")}</span>
        </a>
      </PageHero>

      {/* Overview */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2] border-b border-[#E9E9E6]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2B]">
              {t("overviewTitle")}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A5568] leading-relaxed">
              {t("overviewDesc")}
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4 Dedicated Unique Image Sections */}
      <section className="py-20 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {sections.map((sec) => (
            <div
              key={sec.id}
              id={sec.id}
              className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <RevealOnScroll
                className={`lg:col-span-6 ${sec.reversed ? "lg:order-2" : ""}`}
              >
                <div
                  data-cursor="view"
                  className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-1 ring-[#D8C6A5]/50"
                >
                  <Image
                    src={sec.image}
                    alt={sec.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </RevealOnScroll>

              <RevealOnScroll
                delay={0.1}
                className={`lg:col-span-6 space-y-4 ${sec.reversed ? "lg:order-1" : ""}`}
              >
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2B]">
                  {sec.title}
                </h2>
                <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
                  {sec.desc}
                </p>
              </RevealOnScroll>
            </div>
          ))}
        </div>
      </section>

      {/* Renovation Process */}
      <section className="py-20 bg-[#E9E9E6]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2B]">
              {tHome("processTitle")}
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-[#D8C6A5]/60 bg-white p-6 shadow-sm"
              >
                <span className="font-display text-3xl font-bold text-[#C9A45C]">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#101D2B]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A5568]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-[#F7F6F2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2B]">
              {tHome("faqTitle")}
            </h2>
          </RevealOnScroll>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
