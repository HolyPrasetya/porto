"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Short editorial entrance (~0.9s). It never delays the page: content renders
 * underneath, the intro leaves as soon as fonts/assets are ready (min 650ms,
 * max 1.5s), plays once per tab session, and can always be skipped.
 * A thin bar appears only if loading is genuinely taking longer than expected.
 */
export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [slow, setSlow] = useState(false);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem("holpras-boot", "1");
    } catch {}
    window.dispatchEvent(new Event("holpras:boot"));
    setVisible(false);
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("holpras-boot");
    } catch {}
    if (seen) {
      setVisible(false);
      return;
    }
    const start = performance.now();
    const loaded = new Promise<void>((res) => {
      if (document.readyState === "complete") res();
      else window.addEventListener("load", () => res(), { once: true });
    });
    const fonts = document.fonts?.ready ?? Promise.resolve();
    let done = false;
    const exit = () => {
      if (done) return;
      done = true;
      finish();
    };
    Promise.all([loaded, fonts]).then(() => {
      const wait = Math.max(0, 650 - (performance.now() - start));
      setTimeout(exit, wait);
    });
    const slowT = setTimeout(() => setSlow(true), 700);
    const maxT = setTimeout(exit, 1500);
    window.addEventListener("keydown", exit);
    return () => {
      clearTimeout(slowT);
      clearTimeout(maxT);
      window.removeEventListener("keydown", exit);
    };
  }, [finish]);

  const words = ["HOLY'S", "PORTFOLIO"];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          onClick={finish}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex cursor-pointer flex-col justify-between bg-[var(--fg)] px-[var(--gutter)] py-8 text-[var(--bg)]"
          role="status"
          aria-label="Loading Holy's Portfolio"
        >
          <p className="meta !text-[var(--bg)]/60">Ignasius Holy Prasetya — Portfolio 2026</p>
          <h1 className="display text-[clamp(2.8rem,10vw,9rem)]">
            {words.map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.1em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, delay: 0.05 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <div className="flex items-center justify-between">
            <span className="meta !text-[var(--bg)]/60">Click or press any key to skip</span>
            {slow && (
              <span className="relative h-px w-32 overflow-hidden bg-[var(--bg)]/20" aria-hidden>
                <motion.span
                  className="absolute inset-y-0 w-1/3 bg-[var(--bg)]"
                  animate={{ x: ["-100%", "300%"] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
