"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { TextReveal } from "@/components/motion/Reveal";
import { CursorParallax, Magnetic } from "@/components/motion/Parallax";
import { useBooted } from "@/hooks/useActiveSection";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const booted = useBooted();
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: booted ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24">
      {/* slow ambient colour, transform/opacity only */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="ambient-a absolute -left-[10%] top-[8%] h-[40rem] w-[40rem] rounded-full bg-[#9fc2b8]/35 blur-[120px]" />
        <div className="ambient-b absolute -right-[8%] top-[30%] h-[36rem] w-[36rem] rounded-full bg-[#a9b9e8]/35 blur-[130px]" />
      </div>

      <div className="wrap grid flex-1 items-center gap-12 pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p {...fade(0.05)} className="meta mb-8">
            Junior iOS Developer · Product Thinker · Designer
          </motion.p>

          <TextReveal
            as="h1"
            text="Holy's Portfolio."
            play={booted}
            delay={0.1}
            stagger={0.09}
            className="display text-[clamp(3.6rem,11.5vw,10.5rem)]"
          />

          <motion.p {...fade(0.55)} className="body-copy mt-8 text-lg">
            Building meaningful digital products through iOS engineering, product thinking, and
            human-centered design.
          </motion.p>

          <motion.p {...fade(0.7)} className="meta mt-8 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            Indonesia · Open to opportunities
          </motion.p>

          <motion.div {...fade(0.85)} className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-6 py-3.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
              >
                Explore work
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                  ↘
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#about"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--fg)]/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-[var(--fg)]"
              >
                About me
                <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          {...fade(0.3)}
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md lg:justify-self-end"
        >
          <CursorParallax max={10}>
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--border)]">
                <Image
                  src="/unnamed-hero.jpg"
                  alt="Portrait of Ignasius Holy Prasetya"
                  fill
                  priority
                  sizes="(min-width: 1024px) 448px, 90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="meta mt-3 flex justify-between">
                <span>Ignasius Holy Prasetya</span>
                <span>BINUS ’27</span>
              </figcaption>
            </figure>
          </CursorParallax>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="meta absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        Scroll
        <span className="scroll-cue block h-8 w-px bg-[var(--fg)]" />
      </a>
    </section>
  );
}
