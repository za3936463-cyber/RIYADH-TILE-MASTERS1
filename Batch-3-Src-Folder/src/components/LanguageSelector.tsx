"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, localeConfig, Locale } from "@/i18n/routing";
import { Globe, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LanguageSelectorProps {
  variant?: "header" | "footer" | "mobile";
}

export function LanguageSelector({ variant = "header" }: LanguageSelectorProps) {
  const currentLocale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleSelect = (nextLocale: Locale) => {
    setOpen(false);
    if (nextLocale === currentLocale) return;
    try {
      localStorage.setItem("rtm_preferred_locale", nextLocale);
      document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // ignore storage errors
    }
    router.replace(pathname, { locale: nextLocale });
  };

  const activeConfig = localeConfig[currentLocale] ?? localeConfig.en;

  const isUpward = variant === "footer";

  return (
    <div ref={containerRef} className="relative inline-block text-start">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${activeConfig.nativeName}`}
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] ${
          variant === "mobile"
            ? "border-[#C9A45C]/40 bg-[#172B40] text-[#F7F6F2] hover:border-[#C9A45C]"
            : "border-[#C9A45C]/50 bg-[#101D2B]/70 text-[#F7F6F2] hover:bg-[#172B40] hover:border-[#C9A45C] backdrop-blur-md"
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" aria-hidden="true" />
        <span>{activeConfig.nativeName}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#D8C6A5] transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Select language"
            initial={{ opacity: 0, y: isUpward ? 6 : -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isUpward ? 6 : -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={`absolute end-0 ${
              isUpward ? "bottom-full mb-2" : "top-full mt-2"
            } z-50 min-w-[160px] rounded-xl border border-[#C9A45C]/30 bg-[#101D2B]/95 p-1.5 shadow-2xl backdrop-blur-xl`}
          >
            {locales.map((loc) => {
              const cfg = localeConfig[loc];
              const isSelected = loc === currentLocale;
              return (
                <li key={loc} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => handleSelect(loc)}
                    dir={cfg.dir}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                      isSelected
                        ? "bg-[#C9A45C]/20 text-[#C9A45C] font-semibold"
                        : "text-[#F7F6F2] hover:bg-white/10"
                    }`}
                  >
                    <span>{cfg.nativeName}</span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
