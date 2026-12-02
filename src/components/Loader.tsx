"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const TITLE = "HOLY'S PORTFOLIO";
const SEGMENTS = 20;

/** Short retro-game boot screen. Plays once per tab session; any click/key skips it. */
export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem("holpras-boot", "1");
    } catch {}
    setVisible(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("holpras-boot")) {
        setVisible(false);
        return;
      }
    } catch {}
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const DUR = 1900;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DUR);
      // ease so it feels like chunky loading steps
      setPct(Math.round(t * t * (3 - 2 * t) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(finish, 450);
    };
    raf = requestAnimationFrame(tick);
    const skip = () => finish();
    window.addEventListener("keydown", skip);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", skip);
    };
  }, [finish]);

  useEffect(() => {
    if (!visible) document.body.style.overflow = "";
  }, [visible]);

  const filled = Math.round((pct / 100) * SEGMENTS);
  const done = pct >= 100;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          onClick={finish}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex cursor-pointer flex-col items-center justify-center bg-[#05070d] px-6 font-[family-name:var(--font-pixel)] text-white"
          style={{ fontFamily: "'Press Start 2P', ui-monospace, monospace" }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(0deg,#fff_0,#fff_1px,transparent_1px,transparent_3px)]"
          />
          <p className="mb-6 text-[10px] tracking-widest text-accent">LEVEL 01</p>
          <h1 className="text-center text-xl leading-relaxed sm:text-3xl">
            {TITLE.split("").map((c, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.05, duration: 0.15 }}
              >
                {c === " " ? " " : c}
              </motion.span>
            ))}
          </h1>

          <div className="mt-10 flex gap-[3px] border-2 border-white/80 p-[3px]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            {Array.from({ length: SEGMENTS }).map((_, i) => (
              <span
                key={i}
                className={`h-4 w-2 sm:w-3 ${i < filled ? "bg-accent shadow-[0_0_8px_rgba(56,152,236,0.8)]" : "bg-white/10"}`}
              />
            ))}
          </div>
          <p className="mt-5 text-[10px] tracking-widest text-white/70">
            {done ? (
              <span className="animate-pulse text-emerald-400">READY! PRESS START</span>
            ) : (
              <>LOADING... {String(pct).padStart(3, "0")}%</>
            )}
          </p>
          <p className="absolute bottom-6 text-[8px] tracking-widest text-white/30">
            CLICK OR PRESS ANY KEY TO SKIP
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
