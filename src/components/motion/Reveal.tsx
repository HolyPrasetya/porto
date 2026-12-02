"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + small upward move, once, when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Word-by-word mask reveal from the bottom. `play` lets the hero wait for the intro. */
export function TextReveal({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.07,
  play = true,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  play?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const show = play && inView;
  const words = text.split(" ");

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.22em] -mb-[0.22em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: reduce ? 0 : "105%", opacity: reduce ? 1 : 0 }}
            animate={show ? { y: 0, opacity: 1 } : undefined}
            transition={{ duration: 0.85, delay: delay + i * stagger, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Counts up once when visible. */
export function CountUp({
  value,
  decimals = 0,
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (v: number) => v.toFixed(decimals) + suffix;
    if (!inView || reduce) {
      el.textContent = fmt(reduce ? value : 0);
      return;
    }
    const c = animate(0, value, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => (el.textContent = fmt(v)),
    });
    return () => c.stop();
  }, [inView, reduce, value, decimals, suffix]);

  // Render the real value on the server so it is correct without JS.
  return (
    <span ref={ref} className={className}>
      {value.toFixed(decimals) + suffix}
    </span>
  );
}
