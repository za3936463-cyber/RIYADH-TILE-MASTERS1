"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Phone, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingActions() {
  const tCommon = useTranslations("common");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(tCommon("waDefaultMsg"));

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end gap-2.5 pointer-events-none"
      dir="ltr"
    >
      {/* Scroll to Top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label={tCommon("scrollTop")}
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto group relative flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C]/50 bg-[#101D2B]/90 text-[#C9A45C] shadow-lg backdrop-blur-md hover:bg-[#C9A45C] hover:text-[#101D2B] transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span className="hidden md:block pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-[#101D2B] px-2.5 py-1 text-xs font-medium text-[#F7F6F2] opacity-0 shadow-lg ring-1 ring-[#C9A45C]/30 transition-opacity group-hover:opacity-100">
              {tCommon("scrollTop")}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Phone Call Button */}
      <motion.a
        href={BUSINESS_INFO.telLink}
        aria-label={tCommon("callNow")}
        initial={{ opacity: 0, scale: 0.8, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.35 }}
        className="pointer-events-auto group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A45C]/60 bg-[#172B40] text-[#F7F6F2] shadow-xl hover:scale-105 hover:bg-[#C9A45C] hover:text-[#101D2B] transition-all"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        <span className="hidden md:block pointer-events-none absolute right-15 whitespace-nowrap rounded-lg bg-[#101D2B] px-3 py-1.5 text-xs font-medium text-[#F7F6F2] opacity-0 shadow-lg ring-1 ring-[#C9A45C]/30 transition-opacity group-hover:opacity-100">
          {BUSINESS_INFO.phoneDisplay}
        </span>
      </motion.a>

      {/* WhatsApp Floating Button with Official #25D366 Green, Pulse & Glow */}
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tCommon("whatsappUs")}
        initial={{ opacity: 0, scale: 0.8, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.35 }}
        className="pointer-events-auto group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#0B1926] shadow-[0_0_28px_rgba(37,211,102,0.5)] hover:scale-110 hover:bg-[#1EBE5D] transition-all"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping"
          style={{ animationDuration: "2.6s" }}
        />
        <WhatsAppIcon className="relative w-7 h-7" />
        <span className="hidden md:block pointer-events-none absolute right-17 whitespace-nowrap rounded-lg bg-[#0B1926] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-xl ring-1 ring-[#25D366]/50 transition-opacity group-hover:opacity-100">
          {tCommon("whatsappUs")}
        </span>
      </motion.a>
    </div>
  );
}
