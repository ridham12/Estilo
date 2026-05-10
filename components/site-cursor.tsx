"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function SiteCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("ESTILO");
  const [active, setActive] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 380, damping: 34 });
  const smoothY = useSpring(y, { stiffness: 380, damping: 34 });
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    setEnabled(media.matches);

    const onPointerMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target instanceof HTMLElement ? event.target.closest<HTMLElement>("[data-cursor]") : null;
      setActive(Boolean(target));
      setLabel(target?.dataset.cursor || "ESTILO");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-12 w-12 items-center justify-center rounded-full border text-[10px] font-black uppercase md:flex"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
        borderColor: "var(--accent)",
        background: active ? "var(--accent)" : "color-mix(in srgb, var(--bg-elevated) 56%, transparent)",
        color: active ? "#080807" : "var(--text)",
        boxShadow: "0 18px 40px rgba(0,0,0,.28)"
      }}
      animate={{ scale: active ? 1.42 : 0.62 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
    >
      <span className="max-w-10 truncate">{label}</span>
    </motion.div>
  );
}
