"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buildWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ArrowUpRight, Phone } from "lucide-react";
import { RevealOnScroll } from "./MotionPrimitives";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({ title, description }: CtaBannerProps) {
  const tHome = useTranslations("home");
  const tCommon = useTranslations("common");

  const waUrl = buildWhatsAppUrl(tCommon("waDefaultMsg"));

  return (
    <section className="relative overflow-hidden bg-[#101D2B] py-20 sm:py-24 text-[#F7F6F2]">
      <div className="absolute inset-0 bg-architectural-grid opacity-60 pointer-events-none" />
      <div className="absolute -top-32 -end-32 h-96 w-96 rounded-full bg-[#C9A45C]/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <RevealOnScroll>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A45C]">
            {tCommon("brandName")}
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F7F6F2]">
            {title || tHome("ctaTitle")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-[#D8C6A5] leading-relaxed">
            {description || tHome("ctaDesc")}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-3.5 text-sm font-semibold text-[#101D2B] shadow-lg hover:bg-[#DFC286] transition-all hover:scale-[1.02]"
            >
              <span>{tCommon("getQuote")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8C6A5]/40 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#F7F6F2] hover:border-[#C9A45C] hover:bg-white/10 transition-all"
            >
              <Phone className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
              <span>{tCommon("contactUs")}</span>
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-[#0B1926] shadow-lg hover:bg-[#1EBE5D] transition-all hover:scale-[1.02]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{tCommon("whatsappUs")}</span>
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
