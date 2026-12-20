"use client";

import Image from "next/image";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { SITE_IMAGES } from "@/data/image-inventory";
import { buildWhatsAppUrl } from "@/data/site-config";
import {
  RevealOnScroll,
  StaggerGrid,
  StaggerItem,
} from "./MotionPrimitives";
import { TestimonialCarousel, TestimonialItem } from "./TestimonialCarousel";
import { FaqAccordion, FaqItem } from "./FaqAccordion";
import { CtaBanner } from "./CtaBanner";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  ArrowUpRight,
  Sparkles,
  Ruler,
  ShieldCheck,
  Building2,
  ClipboardCheck,
  Users,
} from "lucide-react";

const SERVICE_CARDS = [
  {
    key: "tileInstallation",
    image: SITE_IMAGES.home.services.tileInstallation,
    href: "/tile-installation",
  },
  {
    key: "tileRemoval",
    image: SITE_IMAGES.home.services.tileRemoval,
    href: "/services#tileRemoval",
  },
  {
    key: "bathroomRenovation",
    image: SITE_IMAGES.home.services.bathroomRenovation,
    href: "/bathroom-renovation",
  },
  {
    key: "bathroomTiling",
    image: SITE_IMAGES.home.services.bathroomTiling,
    href: "/bathroom-renovation#bathroom-tiling",
  },
  {
    key: "floorWallTiling",
    image: SITE_IMAGES.home.services.floorWallTiling,
    href: "/services#floorWallTiling",
  },
  {
    key: "marbleStaircase",
    image: SITE_IMAGES.home.services.marbleStaircase,
    href: "/services#marbleStaircase",
  },
  {
    key: "sidewalkPaving",
    image: SITE_IMAGES.home.services.sidewalkPaving,
    href: "/services#sidewalkPaving",
  },
  {
    key: "roofTiling",
    image: SITE_IMAGES.home.services.roofTiling,
    href: "/services#roofTiling",
  },
] as const;

const WHY_ICONS = [
  Sparkles,
  Ruler,
  ShieldCheck,
  Building2,
  ClipboardCheck,
  Users,
];

export function HomeClient() {
  const tHome = useTranslations("home");
  const tCommon = useTranslations("common");
  const tSvc = useTranslations("servicesList");

  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const whyItems = tHome.raw("whyItems") as Array<{ title: string; desc: string }>;
  const processSteps = tHome.raw("processSteps") as Array<{
    num: string;
    title: string;
    desc: string;
  }>;
  const testimonials = tHome.raw("testimonials") as TestimonialItem[];
  const faqs = tHome.raw("faqs") as FaqItem[];

  const waUrl = buildWhatsAppUrl(tCommon("waDefaultMsg"));

  return (
    <>
      {/* SECTION 1: CINEMATIC HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] sm:min-h-screen flex items-center overflow-hidden bg-[#101D2B] pt-24 pb-16"
      >
        <motion.div
          style={prefersReduced ? undefined : { y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 scale-105"
        >
          <Image
            src={SITE_IMAGES.home.hero}
            alt={tHome("heroTitle")}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#101D2B]/95 via-[#101D2B]/75 to-[#101D2B]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101D2B] via-transparent to-[#101D2B]/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/50 bg-[#101D2B]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] backdrop-blur-md">
                {tHome("heroEyebrow")}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#F7F6F2] leading-[1.08]"
            >
              {tHome("heroTitle")}
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base sm:text-xl text-[#D8C6A5] leading-relaxed max-w-2xl"
            >
              {tHome("heroDesc")}
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-3.5 text-sm font-semibold text-[#101D2B] shadow-xl hover:bg-[#DFC286] transition-all hover:scale-[1.02]"
              >
                <span>{tCommon("exploreServices")}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F6F2]/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-[#F7F6F2] backdrop-blur-md hover:border-[#C9A45C] hover:bg-white/15 transition-all"
              >
                <span>{tCommon("getQuote")}</span>
              </Link>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0B1926] shadow-lg hover:bg-[#1EBE5D] transition-all hover:scale-[1.02]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{tCommon("whatsappUs")}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRODUCTION */}
      <section className="py-20 sm:py-28 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <RevealOnScroll className="lg:col-span-6">
              <div
                data-cursor="view"
                className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-[#D8C6A5]/50"
              >
                <Image
                  src={SITE_IMAGES.home.intro}
                  alt={tHome("introTitle")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.15} className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
                {tHome("introEyebrow")}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101D2B] leading-tight">
                {tHome("introTitle")}
              </h2>
              <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
                {tHome("introDesc1")}
              </p>
              <p className="text-base text-[#4A5568] leading-relaxed">
                {tHome("introDesc2")}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#172B40] px-7 py-3.5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#101D2B] transition-colors"
                >
                  <span>{tCommon("learnMore")}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-[#172B40]/25 px-6 py-3.5 text-sm font-semibold text-[#172B40] hover:border-[#C9A45C] transition-colors"
                >
                  <span>{tCommon("viewGallery")}</span>
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* SECTION 3: MAIN SERVICES (8 UNIQUE CARDS) */}
      <section className="py-20 sm:py-28 bg-[#E9E9E6]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              {tHome("servicesEyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101D2B]">
              {tHome("servicesTitle")}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A5568]">
              {tHome("servicesSubtitle")}
            </p>
          </RevealOnScroll>

          <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_CARDS.map((card) => {
              const title = tSvc(`${card.key}.title`);
              const desc = tSvc(`${card.key}.shortDesc`);
              return (
                <StaggerItem key={card.key}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D8C6A5]/50 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A45C] hover:shadow-xl">
                    <div
                      data-cursor="view"
                      className="relative aspect-[4/3] overflow-hidden bg-[#172B40]"
                    >
                      <Image
                        src={card.image}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101D2B]/55 via-transparent to-transparent" />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#101D2B] group-hover:text-[#172B40]">
                          {title}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed">
                          {desc}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E9E9E6] flex items-center justify-between gap-2">
                        <Link
                          href={card.href}
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#172B40] hover:text-[#C9A45C] transition-colors"
                        >
                          <span>{tCommon("learnMore")}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                        <a
                          href={buildWhatsAppUrl(`${tCommon("waDefaultMsg")} (${title})`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${tCommon("whatsappUs")} — ${title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/15 text-[#128C7E] hover:bg-[#25D366] hover:text-[#0B1926] transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US */}
      <section className="py-20 sm:py-28 bg-[#172B40] text-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              {tHome("whyEyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
              {tHome("whyTitle")}
            </h2>
          </RevealOnScroll>

          <StaggerGrid className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyItems.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <StaggerItem key={idx}>
                  <div className="h-full rounded-2xl border border-[#C9A45C]/25 bg-[#101D2B]/60 p-7 transition-all duration-300 hover:border-[#C9A45C] hover:bg-[#101D2B]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C9A45C]/15 text-[#C9A45C]">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-[#F7F6F2]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#D8C6A5]/90 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 5: FEATURED ARCHITECTURAL SHOWCASE */}
      <section className="py-20 sm:py-28 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
                {tHome("showcaseEyebrow")}
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101D2B]">
                {tHome("showcaseTitle")}
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#4A5568]">
              {tHome("showcaseDesc")}
            </p>
          </RevealOnScroll>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
            <RevealOnScroll className="md:col-span-6">
              <div
                data-cursor="view"
                className="relative aspect-[16/11] overflow-hidden rounded-3xl shadow-lg"
              >
                <Image
                  src={SITE_IMAGES.home.showcase[0]}
                  alt={tHome("showcaseTitle")}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1} className="md:col-span-3">
              <div
                data-cursor="view"
                className="relative aspect-[4/5] md:aspect-auto md:h-full overflow-hidden rounded-3xl shadow-lg"
              >
                <Image
                  src={SITE_IMAGES.home.showcase[1]}
                  alt={tHome("showcaseEyebrow")}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2} className="md:col-span-3">
              <div
                data-cursor="view"
                className="relative aspect-[4/5] md:aspect-auto md:h-full overflow-hidden rounded-3xl shadow-lg"
              >
                <Image
                  src={SITE_IMAGES.home.showcase[2]}
                  alt={tHome("showcaseTitle")}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* SECTION 6: 5-STEP WORK PROCESS */}
      <section className="py-20 sm:py-28 bg-[#E9E9E6]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              {tHome("processEyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101D2B]">
              {tHome("processTitle")}
            </h2>
          </RevealOnScroll>

          <StaggerGrid className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((step) => (
              <StaggerItem key={step.num}>
                <div className="relative h-full rounded-2xl border border-[#D8C6A5]/60 bg-white p-6 shadow-sm">
                  <span className="font-display text-4xl font-bold text-[#C9A45C]/80">
                    {step.num}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#101D2B]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 7: CUSTOMER TESTIMONIALS CAROUSEL */}
      <section className="py-20 sm:py-28 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              {tHome("testimonialsEyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101D2B]">
              {tHome("testimonialsTitle")}
            </h2>
          </RevealOnScroll>

          <TestimonialCarousel
            items={testimonials}
            notice={tHome("testimonialsNotice")}
          />
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section className="py-20 sm:py-28 bg-[#E9E9E6]/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              {tHome("faqEyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101D2B]">
              {tHome("faqTitle")}
            </h2>
          </RevealOnScroll>

          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* SECTION 9: PREMIUM CTA */}
      <CtaBanner />
    </>
  );
}
