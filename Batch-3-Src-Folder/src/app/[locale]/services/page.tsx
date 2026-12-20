import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { RevealOnScroll } from "@/components/MotionPrimitives";
import { SITE_IMAGES } from "@/data/image-inventory";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Check, ArrowUpRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: t("servicesTitle"),
    description: t("servicesDescription"),
    alternates: {
      canonical: `${BUSINESS_INFO.domain}/${locale}/services`,
      languages: {
        en: `${BUSINESS_INFO.domain}/en/services`,
        ar: `${BUSINESS_INFO.domain}/ar/services`,
        ur: `${BUSINESS_INFO.domain}/ur/services`,
      },
    },
  };
}

const SERVICE_SECTIONS = [
  {
    key: "tileInstallation",
    image: SITE_IMAGES.servicesPage.items.tileInstallation,
    detailHref: "/tile-installation",
  },
  {
    key: "tileRemoval",
    image: SITE_IMAGES.servicesPage.items.tileRemoval,
    detailHref: "/contact#quote-form",
  },
  {
    key: "bathroomRenovation",
    image: SITE_IMAGES.servicesPage.items.bathroomRenovation,
    detailHref: "/bathroom-renovation",
  },
  {
    key: "bathroomTiling",
    image: SITE_IMAGES.servicesPage.items.bathroomTiling,
    detailHref: "/bathroom-renovation#bathroom-tiling",
  },
  {
    key: "floorWallTiling",
    image: SITE_IMAGES.servicesPage.items.floorWallTiling,
    detailHref: "/tile-installation",
  },
  {
    key: "marbleStaircase",
    image: SITE_IMAGES.servicesPage.items.marbleStaircase,
    detailHref: "/contact#quote-form",
  },
  {
    key: "sidewalkPaving",
    image: SITE_IMAGES.servicesPage.items.sidewalkPaving,
    detailHref: "/contact#quote-form",
  },
  {
    key: "roofTiling",
    image: SITE_IMAGES.servicesPage.items.roofTiling,
    detailHref: "/contact#quote-form",
  },
] as const;

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tPage = await getTranslations({ locale, namespace: "servicesPage" });
  const tSvc = await getTranslations({ locale, namespace: "servicesList" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <PageHero
        imageSrc={SITE_IMAGES.servicesPage.hero}
        imageAlt={tPage("heroTitle")}
        eyebrow={tPage("heroEyebrow")}
        title={tPage("heroTitle")}
        description={tPage("heroDesc")}
      />

      <section className="py-20 sm:py-28 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {SERVICE_SECTIONS.map((svc, idx) => {
            const title = tSvc(`${svc.key}.title`);
            const fullDesc = tSvc(`${svc.key}.fullDesc`);
            const benefits = tSvc.raw(`${svc.key}.benefits`) as string[];
            const applications = tSvc(`${svc.key}.applications`);
            const reversed = idx % 2 === 1;

            return (
              <div
                key={svc.key}
                id={svc.key}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center rounded-3xl border border-[#E9E9E6] bg-white p-6 sm:p-10 shadow-sm"
              >
                <RevealOnScroll
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div
                    data-cursor="view"
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg"
                  >
                    <Image
                      src={svc.image}
                      alt={title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </RevealOnScroll>

                <RevealOnScroll
                  delay={0.1}
                  className={`lg:col-span-6 space-y-5 ${reversed ? "lg:order-1" : ""}`}
                >
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C]">
                    0{idx + 1}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101D2B]">
                    {title}
                  </h2>
                  <p className="text-base text-[#4A5568] leading-relaxed">
                    {fullDesc}
                  </p>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B40] mb-2.5">
                      {tPage("benefitsLabel")}
                    </h3>
                    <ul className="space-y-2">
                      {benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-[#4A5568]">
                          <Check className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#F7F6F2] p-4 border border-[#E9E9E6]">
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#C9A45C]">
                      {tPage("applicationsLabel")}
                    </span>
                    <p className="mt-1 text-sm text-[#172B40]">{applications}</p>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href={svc.detailHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#172B40] px-6 py-3 text-xs sm:text-sm font-semibold text-[#F7F6F2] hover:bg-[#101D2B] transition-colors"
                    >
                      <span>
                        {svc.detailHref.includes("contact")
                          ? tPage("quoteCta")
                          : tPage("detailCta")}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                    </Link>

                    <a
                      href={buildWhatsAppUrl(`${tCommon("waDefaultMsg")} (${title})`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-bold text-[#0B1926] hover:bg-[#1EBE5D] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>{tCommon("whatsappUs")}</span>
                    </a>
                  </div>
                </RevealOnScroll>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
