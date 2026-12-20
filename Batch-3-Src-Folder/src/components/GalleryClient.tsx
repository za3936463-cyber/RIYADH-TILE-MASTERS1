"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { PageHero } from "./PageHero";
import { CtaBanner } from "./CtaBanner";
import {
  CLIENT_GALLERY_PHOTOS,
  SITE_IMAGES,
  GalleryPhoto,
} from "@/data/image-inventory";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

export function GalleryClient() {
  const t = useTranslations("galleryPage");
  const [filter, setFilter] = useState<"all" | "bathroom" | "floor">("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visiblePhotos =
    filter === "all"
      ? CLIENT_GALLERY_PHOTOS
      : CLIENT_GALLERY_PHOTOS.filter((p) => p.categoryKey === filter);

  const openLightbox = (photo: GalleryPhoto) => {
    const idx = visiblePhotos.findIndex((p) => p.id === photo.id);
    setActiveIndex(idx >= 0 ? idx : 0);
    setZoomed(false);
    dialogRef.current?.showModal();
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    setZoomed(false);
    dialogRef.current?.close();
  }, []);

  const showPrev = useCallback(() => {
    setZoomed(false);
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setZoomed(false);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  // Fallback for browsers without native <dialog closedby="any"> + keyboard arrows
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setActiveIndex(null);
      setZoomed(false);
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback for browsers without closedBy
    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      };
      dialog.addEventListener("click", handleBackdropClick);
      cleanupFallback = () =>
        dialog.removeEventListener("click", handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, showPrev, showNext]);

  const activePhoto =
    activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  return (
    <>
      <PageHero
        imageSrc={SITE_IMAGES.galleryPage.hero}
        imageAlt={t("heroTitle")}
        eyebrow={t("heroEyebrow")}
        title={t("heroTitle")}
        description={t("heroDesc")}
      />

      <section className="py-16 sm:py-24 bg-[#F7F6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter + Count Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery filter">
              {(
                [
                  { key: "all", label: t("filterAll") },
                  { key: "bathroom", label: t("filterBathroom") },
                  { key: "floor", label: t("filterFloor") },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                    filter === tab.key
                      ? "bg-[#172B40] text-[#C9A45C] shadow-md"
                      : "border border-[#D8C6A5] bg-white text-[#172B40] hover:border-[#C9A45C]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="text-xs font-semibold uppercase tracking-widest text-[#4A5568]">
              {visiblePhotos.length} {t("photoCount")}
            </p>
          </div>

          {/* Genuine Client Photographs Masonry / Editorial Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {visiblePhotos.map((photo) => {
                const title = t(photo.titleKey);
                const caption = t(photo.captionKey);
                return (
                  <motion.article
                    key={photo.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#D8C6A5]/60 bg-white shadow-sm hover:border-[#C9A45C] hover:shadow-xl transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => openLightbox(photo)}
                      data-cursor="view"
                      aria-label={`${title} — ${caption}`}
                      className="relative aspect-[3/4] w-full overflow-hidden bg-[#101D2B] text-start focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
                    >
                      <Image
                        src={photo.src}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101D2B]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#C9A45C] text-[#101D2B] shadow-lg">
                          <ZoomIn className="w-5 h-5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="font-display text-lg font-bold text-[#101D2B]">
                          {title}
                        </h2>
                        <p className="mt-2 text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                          {caption}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Native Top-Layer Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        className="m-auto max-h-[92vh] max-w-5xl w-[94vw] rounded-3xl bg-[#101D2B] text-[#F7F6F2] p-0 border border-[#C9A45C]/40 shadow-2xl overflow-hidden"
      >
        {activePhoto && (
          <div className="flex flex-col max-h-[92vh]">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
              <h2 id="lightbox-title" className="font-display text-lg sm:text-xl font-bold truncate">
                {t(activePhoto.titleKey)}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  className="rounded-full border border-white/20 p-2 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
                >
                  {zoomed ? (
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={t("lightboxClose")}
                  autoFocus
                  className="rounded-full border border-white/20 p-2 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-[55vh] max-h-[70vh] overflow-auto bg-black/60 flex items-center justify-center p-4">
              <div
                className={`relative transition-transform duration-300 ${
                  zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                }`}
                onClick={() => setZoomed((z) => !z)}
              >
                <Image
                  src={activePhoto.src}
                  alt={t(activePhoto.titleKey)}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  className="max-h-[65vh] w-auto object-contain rounded-lg"
                />
              </div>

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={t("lightboxPrev")}
                    className="absolute start-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#101D2B]/85 border border-[#C9A45C]/40 text-[#F7F6F2] hover:bg-[#C9A45C] hover:text-[#101D2B] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={t("lightboxNext")}
                    className="absolute end-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#101D2B]/85 border border-[#C9A45C]/40 text-[#F7F6F2] hover:bg-[#C9A45C] hover:text-[#101D2B] transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-4 bg-[#101D2B] border-t border-white/10 text-sm text-[#D8C6A5]">
              {t(activePhoto.captionKey)}
            </div>
          </div>
        )}
      </dialog>

      <CtaBanner />
    </>
  );
}
