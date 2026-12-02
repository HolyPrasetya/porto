"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Soft colour field behind the whole page. Each blob moves vertically at its own
 * speed as you scroll, and one blob follows the active project accent, so the page
 * feels alive without touching content. Vertical only, transform/opacity only.
 */
export default function Backdrop() {
  const reduce = useReducedMotion();
  const k = reduce ? 0 : 1;
  const { scrollYProgress } = useScroll();
  const a = useTransform(scrollYProgress, [0, 1], [0, -900 * k]);
  const b = useTransform(scrollYProgress, [0, 1], [0, -1600 * k]);
  const c = useTransform(scrollYProgress, [0, 1], [0, -2400 * k]);
  const d = useTransform(scrollYProgress, [0, 1], [0, -500 * k]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div style={{ y: a }} className="ambient-a absolute -left-[12%] top-[2%] h-[46rem] w-[46rem] rounded-full bg-[#7fd1b9]/45 blur-[110px]" />
      <motion.div style={{ y: b }} className="ambient-b absolute -right-[10%] top-[40%] h-[44rem] w-[44rem] rounded-full bg-[#8fa8f5]/45 blur-[120px]" />
      <motion.div style={{ y: c }} className="ambient-a absolute left-[18%] top-[110%] h-[40rem] w-[40rem] rounded-full bg-[#f6b98a]/45 blur-[120px]" />
      <motion.div style={{ y: d }} className="ax ambient-b absolute right-[8%] top-[-6%] h-[34rem] w-[34rem] rounded-full bg-[var(--accent)]/35 blur-[120px]" />
    </div>
  );
}
