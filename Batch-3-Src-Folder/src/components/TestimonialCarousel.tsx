"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Pause, Play, Info } from "lucide-react";

export interface TestimonialItem {
  initials: string;
  name: string;
  service: string;
  rating: number;
  quote: string;
}

interface TestimonialCarouselProps {
  items: TestimonialItem[];
  notice: string;
}

export function TestimonialCarousel({ items, notice }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReduced || items.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, prefersReduced, items.length]);

  const current = items[index] ?? items[0];
  if (!current) return null;

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Transparent Demonstration Notice */}
      <div className="mb-6 flex items-center justify-center gap-2 rounded-full border border-[#C9A45C]/30 bg-[#C9A45C]/10 px-4 py-2 text-xs text-[#172B40] text-center">
        <Info className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
        <span>{notice}</span>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-[#D8C6A5]/60 bg-white p-8 sm:p-12 shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center text-center"
          >
            {/* Circular Profile Monogram DP */}
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#172B40] text-lg font-bold text-[#C9A45C] ring-4 ring-[#D8C6A5]/50 shadow-md">
              {current.initials}
            </div>

            {/* Star Rating */}
            <div
              className="mt-5 flex items-center gap-1 text-[#C9A45C]"
              aria-label={`${current.rating} out of 5 stars`}
            >
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
              ))}
            </div>

            {/* Review Quote */}
            <blockquote className="mt-6 font-display text-xl sm:text-2xl leading-relaxed text-[#101D2B]">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            {/* Customer Name & Service Category */}
            <div className="mt-6">
              <p className="text-base font-bold text-[#172B40]">{current.name}</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">
                {current.service}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E9E6] text-[#172B40] hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-7 bg-[#C9A45C]" : "w-2 bg-[#D8C6A5]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E9E6] text-[#172B40] hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            className="ms-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E9E6] text-[#172B40] hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
          >
            {paused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
