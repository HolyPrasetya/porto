"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import SectionHeader from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { useCanHover } from "@/hooks/useActiveSection";
import { organizations } from "@/data/organization";

export default function Organization() {
  const canHover = useCanHover();
  const [active, setActive] = useState(0);
  const photoRef = useRef<HTMLDivElement>(null);
  // Observe the unclipped wrapper; a fully clipped element is never "in view".
  const photoIn = useInView(photoRef, { once: true, amount: 0.2 });

  return (
    <section id="organization" className="section border-t border-line">
      <div className="wrap">
        <SectionHeader
          n="05"
          label="Beyond the screen"
          title="Beyond the screen, there's a different side of me."
        />

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          {/* photo, revealed with a vertical clip */}
          <div className="hidden lg:col-span-5 lg:block">
            <div ref={photoRef} className="sticky top-28">
              <motion.div
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: photoIn ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--border)]"
              >
                {organizations.map((o, i) => (
                  <Image
                    key={o.name}
                    src={o.image}
                    alt={o.name}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className={`object-cover transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </motion.div>
            </div>
          </div>

          {/* short timeline */}
          <ol className="border-t border-line lg:col-span-7">
            {organizations.map((o, i) => (
              <li
                key={o.name}
                onMouseEnter={() => canHover && setActive(i)}
                onFocus={() => setActive(i)}
                className="border-b border-line"
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className="grid w-full gap-x-6 gap-y-2 py-8 text-left sm:grid-cols-[9rem_1fr]"
                >
                  <span className="meta pt-1.5">{o.period}</span>
                  <span>
                    <span
                      className={`display block text-3xl transition-colors sm:text-4xl ${
                        active === i ? "text-fg" : "text-fg/45"
                      }`}
                    >
                      {o.name}
                    </span>
                    <span className="ax ink mt-1 block text-sm font-medium">{o.role}</span>
                    <span className="body-copy mt-3 block text-[0.95rem]">{o.description}</span>
                  </span>
                </button>
                {/* photo inline on narrow screens, where the sticky image is far away */}
                <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-sm bg-[var(--border)] lg:hidden">
                  <Image src={o.image} alt={o.name} fill sizes="100vw" className="object-cover" />
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Reveal>
          <p className="meta mt-10">Discipline, leadership and teamwork, learned off-screen.</p>
        </Reveal>
      </div>
    </section>
  );
}
