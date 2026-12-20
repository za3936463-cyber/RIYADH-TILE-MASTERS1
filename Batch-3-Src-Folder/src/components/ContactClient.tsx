"use client";

import { useState, FormEvent } from "react";
import { useTranslations } from "next-intl";
import { PageHero } from "./PageHero";
import { RevealOnScroll } from "./MotionPrimitives";
import { SITE_IMAGES } from "@/data/image-inventory";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/site-config";
import { WhatsAppIcon } from "./WhatsAppIcon";
import {
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Upload,
} from "lucide-react";

const SERVICE_KEYS = [
  "tileInstallation",
  "tileRemoval",
  "bathroomRenovation",
  "bathroomTiling",
  "floorWallTiling",
  "marbleStaircase",
  "sidewalkPaving",
  "roofTiling",
] as const;

export function ContactClient() {
  const t = useTranslations("contactPage");
  const tCommon = useTranslations("common");
  const tSvc = useTranslations("servicesList");

  const [enquiryStatus, setEnquiryStatus] = useState<{
    type: "idle" | "loading" | "success" | "whatsapp" | "error";
    message?: string;
    whatsappUrl?: string;
  }>({ type: "idle" });

  const [quoteStatus, setQuoteStatus] = useState<{
    type: "idle" | "loading" | "success" | "whatsapp" | "error";
    message?: string;
    whatsappUrl?: string;
  }>({ type: "idle" });

  const [selectedFileName, setSelectedFileName] = useState<string>("");

  const waUrl = buildWhatsAppUrl(tCommon("waDefaultMsg"));

  async function handleEnquirySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setEnquiryStatus({ type: "loading" });
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed");
      if (json.delivered) {
        setEnquiryStatus({ type: "success", message: t("successEnquiry") });
        form.reset();
      } else {
        if (json.whatsappFallbackUrl) {
          window.open(json.whatsappFallbackUrl, "_blank", "noopener,noreferrer");
        }
        setEnquiryStatus({
          type: "whatsapp",
          message: t("whatsappFallbackNotice"),
          whatsappUrl: json.whatsappFallbackUrl,
        });
      }
    } catch {
      setEnquiryStatus({ type: "error", message: t("errorGeneric") });
    }
  }

  async function handleQuoteSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setQuoteStatus({ type: "loading" });
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed");
      if (json.delivered) {
        setQuoteStatus({ type: "success", message: t("successQuote") });
        setSelectedFileName("");
        form.reset();
      } else {
        if (json.whatsappFallbackUrl) {
          window.open(json.whatsappFallbackUrl, "_blank", "noopener,noreferrer");
        }
        setQuoteStatus({
          type: "whatsapp",
          message: t("whatsappFallbackNotice"),
          whatsappUrl: json.whatsappFallbackUrl,
        });
      }
    } catch {
      setQuoteStatus({ type: "error", message: t("errorGeneric") });
    }
  }

  return (
    <>
      <PageHero
        imageSrc={SITE_IMAGES.contactPage.hero}
        imageAlt={t("heroTitle")}
        eyebrow={t("heroEyebrow")}
        title={t("heroTitle")}
        description={t("heroDesc")}
      />

      {/* Contact Cards */}
      <section className="py-16 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={BUSINESS_INFO.telLink}
              className="group rounded-2xl border border-[#D8C6A5]/60 bg-white p-7 shadow-sm hover:border-[#C9A45C] hover:shadow-lg transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B40] text-[#C9A45C]">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#101D2B]">
                {t("phoneCardTitle")}
              </h2>
              <p className="mt-2 text-lg font-semibold text-[#172B40]" dir="ltr">
                {BUSINESS_INFO.phoneDisplay}
              </p>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#25D366]/40 bg-white p-7 shadow-sm hover:border-[#25D366] hover:shadow-lg transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-[#0B1926]">
                <WhatsAppIcon className="w-6 h-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#0B1926]">
                {t("waCardTitle")}
              </h2>
              <p className="mt-2 text-sm text-[#747B83]">{t("waCardDesc")}</p>
            </a>

            <div className="rounded-2xl border border-[#D8C6A5]/60 bg-white p-7 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C9A45C]/15 text-[#C9A45C]">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#101D2B]">
                {t("locCardTitle")}
              </h2>
              <p className="mt-2 text-sm text-[#4A5568]">{t("locCardDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* General Enquiry Form + Architectural Studio Photo */}
      <section className="py-12 sm:py-16 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <RevealOnScroll className="lg:col-span-7 rounded-3xl border border-[#E9E9E6] bg-white p-6 sm:p-10 shadow-sm">
              <h2 className="font-display text-3xl font-bold text-[#101D2B]">
                {t("enquiryTitle")}
              </h2>
              <p className="mt-2 text-sm text-[#4A5568]">{t("enquirySubtitle")}</p>

              <form
                onSubmit={handleEnquirySubmit}
                aria-label={t("enquiryTitle")}
                className="mt-7 space-y-5"
              >
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  aria-hidden="true"
                  autoComplete="off"
                  className="visually-hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enq-name" className="block text-sm font-semibold text-[#172B40] mb-1.5">
                      {t("fields.fullName")} *
                    </label>
                    <input
                      id="enq-name"
                      name="fullName"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      className="rtm-input w-full rounded-xl border border-[#D8C6A5] bg-[#F7F6F2]/50 px-4 py-3 text-base text-[#101D2B] focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-phone" className="block text-sm font-semibold text-[#172B40] mb-1.5">
                      {t("fields.phone")} *
                    </label>
                    <input
                      id="enq-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      minLength={8}
                      autoComplete="tel"
                      dir="ltr"
                      placeholder="+966 5X XXX XXXX"
                      className="rtm-input w-full rounded-xl border border-[#D8C6A5] bg-[#F7F6F2]/50 px-4 py-3 text-base text-[#101D2B] focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enq-email" className="block text-sm font-semibold text-[#172B40] mb-1.5">
                      {t("fields.email")}
                    </label>
                    <input
                      id="enq-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="rtm-input w-full rounded-xl border border-[#D8C6A5] bg-[#F7F6F2]/50 px-4 py-3 text-base text-[#101D2B] focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-service" className="block text-sm font-semibold text-[#172B40] mb-1.5">
                      {t("fields.service")} *
                    </label>
                    <select
                      id="enq-service"
                      name="service"
                      required
                      className="rtm-input w-full rounded-xl border border-[#D8C6A5] bg-[#F7F6F2]/50 px-4 py-3 text-base text-[#101D2B] focus:border-[#C9A45C] focus:outline-none"
                    >
                      {SERVICE_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {tSvc(`${key}.title`)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="enq-type" className="block text-sm font-semibold text-[#172B40] mb-1.5">
                      {t("fields.projectType")} *
                    </label>
                    <select
                      id="enq-type"
                      name="projectType"
                      required
                      className="rtm-input w-full rounded-xl border border-[#D8C6A5] bg-[#F7F6F2]/50 px-4 py-3 text-base text-[#101D2B] focus:border-[#C9A45C] focus:outline-none"
                    >
                      <option value="residential">{t("fields.residential")}</option>
                      <option value="commercial">{t("fields.commercial")}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enq-location" className="block text-sm font-semibold text-[#172B40] mb-1.5">
                      {t("fields.location")} *
                    </label>
                    <input
                      id="enq-location"
                      name="location"
                      type="text"
                      required
                      minLength={2}
                      className="rtm-input w-full rounded-xl border border-[#D8C6A5] bg-[#F7F6F2]/50 px-4 py-3 text-base text-[#101D2B] focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-details" className="block text-sm font-semibold text-[#172B40] mb-1.5">
                    {t("fields.details")} *
                  </label>
                  <textarea
                    id="enq-details"
                    name="details"
                    rows={4}
                    required
                    minLength={5}
                    className="rtm-input w-full rounded-xl border border-[#D8C6A5] bg-[#F7F6F2]/50 px-4 py-3 text-base text-[#101D2B] focus:border-[#C9A45C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={enquiryStatus.type === "loading"}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#172B40] px-8 py-3.5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#101D2B] disabled:opacity-60 transition-colors"
                >
                  <Send className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>
                    {enquiryStatus.type === "loading"
                      ? t("fields.submitting")
                      : t("fields.submitEnquiry")}
                  </span>
                </button>

                <div aria-live="polite" className="min-h-[1.5rem]">
                  {enquiryStatus.type === "success" && (
                    <div className="flex items-start gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                      <span>{enquiryStatus.message}</span>
                    </div>
                  )}
                  {enquiryStatus.type === "whatsapp" && enquiryStatus.whatsappUrl && (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-4 text-sm text-emerald-950 space-y-3">
                      <p>{enquiryStatus.message}</p>
                      <a
                        href={enquiryStatus.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#0B1926] hover:bg-[#1EBE5D] transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>{t("whatsappFallbackButton")}</span>
                      </a>
                    </div>
                  )}
                  {enquiryStatus.type === "error" && (
                    <div className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-900">
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
                      <span>{enquiryStatus.message}</span>
                    </div>
                  )}
                </div>
              </form>
            </RevealOnScroll>

            {/* Riyadh Service Coverage Map */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#D8C6A5]/60 bg-white shadow-sm">
                <div className="px-5 py-3.5 border-b border-[#E9E9E6] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-[#101D2B]">{t("mapTitle")}</h3>
                </div>
                <iframe
                  title={t("mapTitle")}
                  src={`https://www.google.com/maps?q=${BUSINESS_INFO.coordinates.lat},${BUSINESS_INFO.coordinates.lng}&z=11&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Free Quote Request Section */}
      <section id="quote-form" className="scroll-mt-24 py-16 sm:py-24 bg-[#172B40] text-[#F7F6F2]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
              {tCommon("brandName")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold">
              {t("quoteTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#D8C6A5]">
              {t("quoteSubtitle")}
            </p>
          </RevealOnScroll>

          <form
            onSubmit={handleQuoteSubmit}
            aria-label={t("quoteTitle")}
            className="rounded-3xl border border-[#C9A45C]/30 bg-[#101D2B]/90 p-6 sm:p-10 shadow-2xl space-y-5"
          >
            {/* Honeypot */}
            <input
              type="text"
              name="company_website"
              tabIndex={-1}
              aria-hidden="true"
              autoComplete="off"
              className="visually-hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-name" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                  {t("fields.fullName")} *
                </label>
                <input
                  id="quote-name"
                  name="customerName"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  className="rtm-input w-full rounded-xl border border-[#C9A45C]/30 bg-[#172B40] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                  {t("fields.phone")} *
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  minLength={8}
                  autoComplete="tel"
                  dir="ltr"
                  placeholder="+966 5X XXX XXXX"
                  className="rtm-input w-full rounded-xl border border-[#C9A45C]/30 bg-[#172B40] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label htmlFor="quote-email" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                  {t("fields.email")}
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="rtm-input w-full rounded-xl border border-[#C9A45C]/30 bg-[#172B40] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="quote-service" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                  {t("fields.service")} *
                </label>
                <select
                  id="quote-service"
                  name="service"
                  required
                  className="rtm-input w-full rounded-xl border border-[#C9A45C]/30 bg-[#172B40] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#C9A45C] focus:outline-none"
                >
                  {SERVICE_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {tSvc(`${key}.title`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="quote-type" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                  {t("fields.projectType")} *
                </label>
                <select
                  id="quote-type"
                  name="projectType"
                  required
                  className="rtm-input w-full rounded-xl border border-[#C9A45C]/30 bg-[#172B40] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#C9A45C] focus:outline-none"
                >
                  <option value="residential">{t("fields.residential")}</option>
                  <option value="commercial">{t("fields.commercial")}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-area" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                  {t("fields.area")}
                </label>
                <input
                  id="quote-area"
                  name="area"
                  type="text"
                  placeholder="e.g. 120 m²"
                  className="rtm-input w-full rounded-xl border border-[#C9A45C]/30 bg-[#172B40] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="quote-method" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                  {t("fields.contactMethod")} *
                </label>
                <select
                  id="quote-method"
                  name="preferredMethod"
                  required
                  className="rtm-input w-full rounded-xl border border-[#C9A45C]/30 bg-[#172B40] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#C9A45C] focus:outline-none"
                >
                  <option value="whatsapp">{t("fields.methodWhatsapp")}</option>
                  <option value="phone">{t("fields.methodPhone")}</option>
                  <option value="email">{t("fields.methodEmail")}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="quote-desc" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                {t("fields.details")} *
              </label>
              <textarea
                id="quote-desc"
                name="description"
                rows={4}
                required
                minLength={5}
                className="rtm-input w-full rounded-xl border border-[#C9A45C]/30 bg-[#172B40] px-4 py-3 text-base text-[#F7F6F2] focus:border-[#C9A45C] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="quote-image" className="block text-sm font-semibold text-[#D8C6A5] mb-1.5">
                {t("fields.imageUpload")}
              </label>
              <label
                htmlFor="quote-image"
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#C9A45C]/40 bg-[#172B40]/60 px-4 py-3.5 text-sm text-[#D8C6A5] hover:border-[#C9A45C] transition-colors"
              >
                <Upload className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {selectedFileName || t("fields.imageUpload")}
                </span>
                <input
                  id="quote-image"
                  name="projectImage"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="visually-hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setSelectedFileName(file ? file.name : "");
                  }}
                />
              </label>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={quoteStatus.type === "loading"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A45C] px-8 py-3.5 text-sm font-semibold text-[#101D2B] shadow-lg hover:bg-[#DFC286] disabled:opacity-60 transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>
                  {quoteStatus.type === "loading"
                    ? t("fields.submitting")
                    : t("fields.submitQuote")}
                </span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0B1926] hover:bg-[#1EBE5D] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{tCommon("whatsappUs")}</span>
              </a>
            </div>

            <div aria-live="polite" className="min-h-[1.5rem]">
              {quoteStatus.type === "success" && (
                <div className="flex items-start gap-2.5 rounded-xl bg-emerald-900/50 border border-emerald-500/40 p-4 text-sm text-emerald-100">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{quoteStatus.message}</span>
                </div>
              )}
              {quoteStatus.type === "whatsapp" && quoteStatus.whatsappUrl && (
                <div className="rounded-xl bg-emerald-900/50 border border-[#25D366]/50 p-4 text-sm text-emerald-100 space-y-3">
                  <p>{quoteStatus.message}</p>
                  <a
                    href={quoteStatus.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-[#0B1926] hover:bg-[#1EBE5D] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{t("whatsappFallbackButton")}</span>
                  </a>
                </div>
              )}
              {quoteStatus.type === "error" && (
                <div className="flex items-start gap-2.5 rounded-xl bg-red-900/50 border border-red-500/40 p-4 text-sm text-red-100">
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />
                  <span>{quoteStatus.message}</span>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
