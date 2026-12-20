"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { PageHero } from "./PageHero";
import { CtaBanner } from "./CtaBanner";
import { SITE_IMAGES } from "@/data/image-inventory";
import { Info, ArrowUpRight } from "lucide-react";

const DEMO_IMAGES = [
  SITE_IMAGES.projectsPage.demos.resVilla,
  SITE_IMAGES.projectsPage.demos.comLobby,
  SITE_IMAGES.projectsPage.demos.tileSalon,
  SITE_IMAGES.projectsPage.demos.bathSuite,
  SITE_IMAGES.projectsPage.demos.marbleStair,
  SITE_IMAGES.projectsPage.demos.outdoorCourtyard,
];

interface ProjectItem {
  id: string;
  category: "residential" | "commercial" | "bathroom" | "marble";
  badge: string;
  title: string;
  desc: string;
}

export function ProjectsClient() {
  const t = useTranslations("projectsPage");
  const [filter, setFilter] = useState<string>("all");

  const items = t.raw("items") as ProjectItem[];
  const categories = t.raw("categories") as Record<string, string>;

  const filtered =
    filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <>
      <PageHero
        imageSrc={SITE_IMAGES.projectsPage.hero}
        imageAlt={t("heroTitle")}
        eyebrow={t("heroEyebrow")}
        title={t("heroTitle")}
        description={t("heroDesc")}
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Demonstration Notice + Link to Genuine Gallery */}
          <div className="mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[#C9A45C]/40 bg-[#C9A45C]/10 p-5">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
              <p className="text-sm text-[#172B40] leading-relaxed">
                {t("demoNotice")}
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-[#172B40] px-5 py-2.5 text-xs font-semibold text-[#F7F6F2] hover:bg-[#101D2B] transition-colors"
            >
              <span>{t("goToGallery")}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
            </Link>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Project categories">
            {Object.entries(categories).map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#172B40] text-[#C9A45C] shadow-md"
                      : "border border-[#D8C6A5] bg-white text-[#172B40] hover:border-[#C9A45C]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Project Cards */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => {
                const originalIndex = items.findIndex((x) => x.id === item.id);
                const imgSrc = DEMO_IMAGES[originalIndex] ?? DEMO_IMAGES[0];
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    className="group overflow-hidden rounded-2xl border border-[#E9E9E6] bg-white shadow-sm hover:border-[#C9A45C] hover:shadow-xl transition-all"
                  >
                    <div
                      data-cursor="view"
                      className="relative aspect-[4/3] overflow-hidden bg-[#172B40]"
                    >
                      <Image
                        src={imgSrc}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 start-3 rounded-full bg-[#101D2B]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C9A45C] backdrop-blur-md">
                        {item.badge}
                      </span>
                    </div>

                    <div className="p-6">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
                        {categories[item.category]}
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-bold text-[#101D2B]">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
