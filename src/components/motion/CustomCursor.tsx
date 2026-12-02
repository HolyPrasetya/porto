"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const LINK = "a, button, [role='button'], summary, input, textarea";

/**
 * Small circular cursor for fine pointers only. The native cursor stays visible.
 * Shows "VIEW ↗" over [data-cursor="view"]. Hidden for touch, reduced motion,
 * and while the keyboard is being used.
 */
export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "view">("default");
  const [keyboard, setKeyboard] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 300, damping: 28, mass: 0.4 });
  const ry = useSpring(y, { stiffness: 300, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOn(true);
    const move = (e: PointerEvent) => {
      setKeyboard(false);
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      if (t?.closest?.("[data-cursor='view']")) setMode("view");
      else if (t?.closest?.(LINK)) setMode("link");
      else setMode("default");
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Tab") setKeyboard(true);
    };
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("keydown", key);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("keydown", key);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduce, x, y]);

  if (!on || keyboard) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
        <motion.div
          animate={{
            width: mode === "view" ? 84 : mode === "link" ? 34 : 16,
            height: mode === "view" ? 84 : mode === "link" ? 34 : 16,
            backgroundColor: mode === "view" ? "var(--fg)" : "rgba(0,0,0,0)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-[var(--fg)]/60"
        >
          <AnimatePresence>
            {mode === "view" && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--bg)]"
              >
                VIEW ↗
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0 -ml-[2px] -mt-[2px] h-1 w-1 rounded-full bg-[var(--fg)]"
      />
    </div>
  );
}
