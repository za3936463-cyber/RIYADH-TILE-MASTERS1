"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, ReactNode } from "react";

interface PageHeroProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHero({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-[54vh] sm:min-h-[60vh] flex items-end overflow-hidden bg-[#101D2B] pt-28 pb-16 sm:pb-20"
    >
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="absolute inset-0 scale-105"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#101D2B] via-[#101D2B]/75 to-[#101D2B]/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/40 bg-[#101D2B]/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] backdrop-blur-md">
            {eyebrow}
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F7F6F2] leading-[1.12]">
            {title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#D8C6A5] leading-relaxed max-w-2xl">
            {description}
          </p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
