"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import SectionHeader from "@/components/layout/SectionHeader";
import { CountUp } from "@/components/motion/Reveal";
import { useCanHover } from "@/hooks/useActiveSection";
import { achievements, type Achievement } from "@/data/achievements";

function Row({
  item,
  index,
  active,
  canHover,
  onActivate,
  onOpen,
}: {
  item: Achievement;
  index: number;
  active: boolean;
  canHover: boolean;
  onActivate: (i: number) => void;
  onOpen: (a: Achievement) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // Touch devices have no hover, so the centred row becomes the active one.
  const centred = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (!canHover && centred) onActivate(index);
  }, [canHover, centred, index, onActivate]);

  return (
    <li
      ref={ref}
      onMouseEnter={() => canHover && onActivate(index)}
      onFocus={() => onActivate(index)}
      onClick={() => onActivate(index)}
      className="relative cursor-default border-b border-line"
    >
      <span
        aria-hidden
        className={`ax absolute bottom-0 left-0 top-0 w-[3px] origin-top bg-[var(--accent)] transition-transform duration-500 ${
          active ? "scale-y-100" : "scale-y-0"
        }`}
      />
      <div className="grid gap-x-6 gap-y-2 py-7 pl-6 sm:grid-cols-[5rem_1fr]">
        <p className="meta pt-1.5">{item.year}</p>
        <div>
          <h3 className="display text-2xl sm:text-3xl">{item.title}</h3>
          <p className="ax ink mt-1 text-sm font-medium">{item.distinction}</p>
          <p className="body-copy mt-3 text-[0.95rem]">{item.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-5">
            {item.link && (
              <a
                href={item.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/a ax inline-flex items-center gap-1.5 text-sm font-medium ink hover:underline"
              >
                {item.link.label}
                <span className="transition-transform duration-300 group-hover/a:-translate-y-0.5 group-hover/a:translate-x-0.5">↗</span>
              </a>
            )}
            {item.image && (
              <button
                type="button"
                onClick={() => onOpen(item)}
                className="meta border-b border-[var(--fg)]/30 pb-0.5 hover:border-[var(--fg)] hover:text-fg"
              >
                View certificate ↗
              </button>
            )}
          </div>
          {/* small thumbnail on touch / narrow screens, where the side preview is hidden */}
          {item.image && (
            <button
              type="button"
              onClick={() => onOpen(item)}
              aria-label={`View ${item.title} full size`}
              className="relative mt-4 block aspect-[4/3] w-40 overflow-hidden rounded-sm bg-[var(--border)] lg:hidden"
            >
              <Image src={item.image} alt="" fill sizes="160px" className="object-cover" />
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Achievements() {
  const canHover = useCanHover();
  const [activeIdx, setActive] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<Achievement | null>(null);
  const preview = activeIdx === null ? null : achievements[activeIdx];

  useEffect(() => {
    if (!lightbox) return;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [lightbox]);

  return (
    <section id="achievements" className="section border-t border-line">
      <div className="wrap">
        <SectionHeader n="04" label="Personal Milestones" title="Achievements & Awards" />

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          {/* left: oversized count + hover preview (desktop) */}
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <p className="display text-[clamp(7rem,16vw,15rem)] leading-[0.85]">
                <CountUp value={achievements.length} />
              </p>
              <p className="meta-lg mt-4">Total achievements</p>

              <div className="relative mt-10 aspect-[4/3] max-w-md overflow-hidden rounded-sm border border-dashed border-line">
                <AnimatePresence mode="wait">
                  {preview?.image ? (
                    <motion.div
                      key={activeIdx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0 bg-[var(--border)]"
                    >
                      <button
                        type="button"
                        onClick={() => setLightbox(preview)}
                        data-cursor="view"
                        aria-label={`View ${preview.title} full size`}
                        className="absolute inset-0"
                      >
                        <Image src={preview.image} alt={preview.title} fill sizes="448px" className="object-contain" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="meta absolute inset-0 flex items-center justify-center px-8 text-center"
                    >
                      {preview ? "Certificate not available. See the details on the right." : "Hover or select an achievement to preview its certificate"}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              <p className="meta mt-3 h-4">{preview?.title}</p>
            </div>
          </aside>

          {/* right: archive timeline */}
          <ol className="border-t border-line lg:col-span-7">
            {achievements.map((a, i) => (
              <Row
                key={a.title + a.year}
                item={a}
                index={i}
                active={activeIdx === i}
                canHover={canHover}
                onActivate={setActive}
                onOpen={setLightbox}
              />
            ))}
          </ol>
        </div>
      </div>

      <AnimatePresence>
        {lightbox?.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/85 p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative aspect-[4/3] w-full max-w-4xl"
            >
              <Image src={lightbox.image} alt={lightbox.title} fill sizes="896px" className="object-contain" />
            </motion.div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="absolute right-6 top-6 text-3xl leading-none text-white/80 hover:text-white"
            >
              ×
            </button>
            <p className="absolute bottom-6 px-6 text-center text-sm text-white/80">{lightbox.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
