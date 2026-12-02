"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary, .cursor-zoom-in";

/**
 * Soft cursor feel: a small dot, a lagging ring that grows over interactive
 * elements, a click pulse and a . The native cursor stays
 * visible, so nothing about navigation changes. Disabled on touch / reduced motion.
 */
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [pulses, setPulses] = useState<{ id: number; x: number; y: number }[]>([]);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.4 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.4 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    let id = 0;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      setHover(!!t?.closest?.(INTERACTIVE));
      const card = t?.closest?.("[data-glow]") as HTMLElement | null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    };
    const downH = (e: PointerEvent) => {
      setDown(true);
      const n = ++id;
      setPulses((p) => [...p.slice(-3), { id: n, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setPulses((p) => p.filter((q) => q.id !== n)), 600);
    };
    const up = () => setDown(false);
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", downH, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", downH);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{ x: rx, y: ry }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{
            scale: down ? 0.85 : hover ? 1.6 : 1,
            backgroundColor: hover ? "rgba(56,152,236,0.12)" : "rgba(56,152,236,0)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="-ml-[10px] -mt-[10px] h-5 w-5 rounded-full border border-accent/60"
        />
      </motion.div>
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0 -ml-[2px] -mt-[2px] h-[4px] w-[4px] rounded-full bg-accent"
      />
      {pulses.map((p) => (
        <motion.span
          key={p.id}
          initial={{ scale: 0.3, opacity: 0.7 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{ left: p.x - 12, top: p.y - 12 }}
          className="absolute h-6 w-6 rounded-full border border-accent"
        />
      ))}
    </div>
  );
}
