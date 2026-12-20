"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_ROUTES, BUSINESS_INFO, buildWhatsAppUrl } from "@/data/site-config";
import { BRAND_ASSETS } from "@/data/image-inventory";
import { LanguageSelector } from "./LanguageSelector";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";

export function Footer() {
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const tFooter = useTranslations("footer");
  const tSvc = useTranslations("servicesList");

  const waUrl = buildWhatsAppUrl(tCommon("waDefaultMsg"));
  const year = new Date().getFullYear();

  const mainServices = [
    { key: "tileInstallation", href: "/tile-installation" },
    { key: "bathroomRenovation", href: "/bathroom-renovation" },
    { key: "floorWallTiling", href: "/services#floorWallTiling" },
    { key: "marbleStaircase", href: "/services#marbleStaircase" },
    { key: "sidewalkPaving", href: "/services#sidewalkPaving" },
    { key: "tileRemoval", href: "/services#tileRemoval" },
  ] as const;

  return (
    <footer className="bg-[#101D2B] text-[#F7F6F2] border-t border-[#C9A45C]/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <div className="inline-flex items-center rounded-xl bg-[#F7F6F2] px-3 py-2 shadow-sm ring-1 ring-[#C9A45C]/40">
                <Image
                  src={BRAND_ASSETS.logo}
                  alt={tCommon("brandName")}
                  width={165}
                  height={62}
                  className="h-12 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#D8C6A5]/90">
              {tFooter("description")}
            </p>
            <div className="pt-1">
              <LanguageSelector variant="footer" />
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] mb-5">
              {tFooter("quickLinks")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ROUTES.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[#E9E9E6]/85 hover:text-[#C9A45C] transition-colors"
                  >
                    <span>{tNav(item.key)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] mb-5">
              {tFooter("ourServices")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {mainServices.map((svc) => (
                <li key={svc.key}>
                  <Link
                    href={svc.href}
                    className="inline-flex items-center gap-1.5 text-[#E9E9E6]/85 hover:text-[#C9A45C] transition-colors"
                  >
                    <span>{tSvc(`${svc.key}.title`)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] mb-5">
              {tFooter("contactInfo")}
            </h3>
            <div className="space-y-3 text-sm text-[#E9E9E6]/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A45C] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{tCommon("location")}</span>
              </div>
              <a
                href={BUSINESS_INFO.telLink}
                className="flex items-center gap-3 hover:text-[#C9A45C] transition-colors"
                dir="ltr"
              >
                <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#0B1926] hover:bg-[#1EBE5D] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{tCommon("whatsappUs")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-3 border-t border-white/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] mb-1.5">
                {tFooter("socialTitle")}
              </p>
              <p className="text-xs text-[#D8C6A5]/70">
                {tFooter("socialPlaceholder")}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C6A5]/75">
          <p>
            © {year} {BUSINESS_INFO.brandName} ({BUSINESS_INFO.arabicBrandName}).{" "}
            {tFooter("rights")}
          </p>
          <p className="text-[#C9A45C]/80">riyadhtilemasters.com</p>
        </div>
      </div>
    </footer>
  );
}
