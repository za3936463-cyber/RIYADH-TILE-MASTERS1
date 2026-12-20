"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_ROUTES, BUSINESS_INFO, buildWhatsAppUrl } from "@/data/site-config";
import { BRAND_ASSETS } from "@/data/image-inventory";
import { LanguageSelector } from "./LanguageSelector";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const waUrl = buildWhatsAppUrl(tCommon("waDefaultMsg"));

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#101D2B]/95 backdrop-blur-xl shadow-lg border-b border-[#C9A45C]/20 py-2.5"
            : "bg-gradient-to-b from-[#101D2B]/90 via-[#101D2B]/60 to-transparent py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Official Brand Logo & Name */}
          <Link
            href="/"
            className="group relative flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A45C] rounded-lg"
            aria-label={tCommon("brandName")}
          >
            <div className="flex items-center justify-center rounded-xl bg-white px-2 py-1 shadow-sm ring-1 ring-[#C9A45C]/40 transition-transform duration-300 group-hover:scale-[1.02]">
              <Image
                src={BRAND_ASSETS.logo}
                alt={tCommon("brandName")}
                width={140}
                height={52}
                priority
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </div>
            <span className="hidden 2xl:block font-display text-base font-bold tracking-wider text-[#F7F5EF] whitespace-nowrap">
              {tCommon("brandName")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ROUTES.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap rounded-lg ${
                    isActive
                      ? "text-[#C9A45C]"
                      : "text-[#F7F6F2]/90 hover:text-[#C9A45C]"
                  }`}
                >
                  {tNav(item.key)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-3 bottom-0.5 h-[2px] bg-[#C9A45C] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions: Single Language Dropdown + WhatsApp CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <LanguageSelector variant="header" />

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#0B1926] shadow-md hover:bg-[#1EBE5D] hover:scale-[1.03] transition-all duration-200"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{tCommon("whatsappUs")}</span>
            </a>
          </div>

          {/* Mobile Controls: Single Language Dropdown + Hamburger */}
          <div className="flex xl:hidden items-center gap-2">
            <div className="lg:hidden">
              <LanguageSelector variant="mobile" />
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={tCommon("openMenu")}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-xl border border-[#C9A45C]/40 bg-[#172B40]/90 p-2.5 text-[#F7F6F2] hover:border-[#C9A45C] transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 xl:hidden"
          >
            <div
              className="absolute inset-0 bg-[#101D2B]/80 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              aria-label="Mobile navigation"
              className="absolute top-0 end-0 bottom-0 w-full max-w-sm bg-[#101D2B] border-s border-[#C9A45C]/25 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="rounded-xl bg-[#F7F6F2] px-2.5 py-1.5">
                    <Image
                      src={BRAND_ASSETS.logo}
                      alt={tCommon("brandName")}
                      width={130}
                      height={48}
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={tCommon("closeMenu")}
                    className="rounded-full border border-white/20 p-2 text-[#F7F6F2] hover:border-[#C9A45C] hover:text-[#C9A45C]"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {NAV_ROUTES.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-[#C9A45C]/15 text-[#C9A45C] border border-[#C9A45C]/30"
                            : "text-[#F7F6F2] hover:bg-white/5"
                        }`}
                      >
                        <span>{tNav(item.key)}</span>
                        <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#F7F6F2]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
                    <span>{tCommon("callNow")}</span>
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-[#0B1926]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{tCommon("whatsappUs")}</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
