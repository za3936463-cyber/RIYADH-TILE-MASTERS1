"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "pointer" | "view">("default");
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { damping: 28, stiffness: 320, mass: 0.5 });
  const ringY = useSpring(cursorY, { damping: 28, stiffness: 320, mass: 0.5 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("[data-cursor='view']")) {
        setVariant("view");
      } else if (
        target.closest("a, button, [role='button'], input, select, textarea, label")
      ) {
        setVariant("pointer");
      } else {
        setVariant("default");
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [cursorX, cursorY, visible]);

  if (!enabled || !visible) return null;

  const ringSize = variant === "view" ? 56 : variant === "pointer" ? 42 : 30;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Outer smooth ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#C9A45C] mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          backgroundColor:
            variant === "view"
              ? "rgba(201, 164, 92, 0.22)"
              : variant === "pointer"
                ? "rgba(201, 164, 92, 0.12)"
                : "rgba(201, 164, 92, 0)",
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
      {/* Central dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#C9A45C]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: variant === "pointer" ? 0.6 : 1,
        }}
      />
    </div>
  );
}
