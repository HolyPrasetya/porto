"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import SectionHeader from "@/components/layout/SectionHeader";
import { dimensions, timeline, type TimelineEntry } from "@/data/experience";
import { allProjects } from "@/data/projects";

function openProject(id: string) {
  window.dispatchEvent(new CustomEvent("holpras:open-project", { detail: id }));
}

function Entry({ entry }: { entry: TimelineEntry }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const active = useInView(ref, { margin: "-40% 0px -40% 0px" });
  const seen = useInView(ref, { once: true, amount: 0.2 });
  const strong = active || !!entry.current;
  const projects = (entry.projects ?? [])
    .map((id) => allProjects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p);

  return (
    <li ref={ref} className="relative pb-20 pl-8 last:pb-0 md:pl-14">
      <span
        aria-hidden
        className={`ax absolute left-0 top-2 h-3 w-3 -translate-x-[5.5px] rounded-full border-2 transition-all duration-500 ${
          strong
            ? "scale-125 border-[var(--accent)] bg-[var(--accent)]"
            : "border-[var(--fg)]/30 bg-[var(--bg)]"
        }`}
      />
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        animate={seen ? { opacity: strong ? 1 : 0.6, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-6 md:grid-cols-12 md:gap-10"
      >
        <div className="md:col-span-3">
          <p className="meta">{entry.period}</p>
          {entry.current && (
            <p className="ax mt-3 inline-flex rounded-full bg-[var(--accent)]/20 px-3 py-1 text-xs font-medium ink">
              Current role
            </p>
          )}
        </div>
        <div className="md:col-span-9">
          <h3 className={`display ${entry.current ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}>
            {entry.title}
          </h3>
          <p className="mt-2 text-muted">{entry.org}</p>
          <p className="body-copy mt-5">{entry.body}</p>

          {entry.current && (
            <dl className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
              {dimensions.map((d) => (
                <div key={d.label}>
                  <dt className="meta">{d.label}</dt>
                  <dd className="mt-2">
                    <span className="font-display text-lg font-bold">{d.title}</span>
                    <span className="mt-1 block text-sm text-muted">{d.text}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {projects.length > 0 && (
            <div className="mt-10">
              <p className="meta mb-4">Related projects</p>
              <ul className="flex flex-wrap gap-4">
                {projects.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => openProject(p.id)}
                      className="group w-36 text-left"
                      aria-label={`Open ${p.name} details`}
                    >
                      <span
                        className="relative block aspect-[16/10] overflow-hidden rounded-sm"
                        style={{ background: p.panel ?? "var(--border)" }}
                      >
                        <Image
                          src={p.image}
                          alt=""
                          fill
                          sizes="144px"
                          className={`${p.fit === "contain" ? "object-contain p-2" : "object-cover"} transition-transform duration-500 group-hover:scale-105 ${p.position ?? ""}`}
                        />
                      </span>
                      <span className="mt-2 block text-sm font-medium">{p.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>
    </li>
  );
}

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 38, mass: 0.3, restDelta: 0.0005 });

  return (
    <section id="experience" className="section border-t border-line">
      <div className="wrap">
        <SectionHeader n="02" label="Experience" title="From problem discovery to shipped product." />
        <div className="relative mt-20">
          <div aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line">
            <motion.div style={{ scaleY }} className="ax h-full w-px origin-top bg-[var(--accent)]" />
          </div>
          <ol ref={ref}>
            {timeline.map((e) => (
              <Entry key={e.id} entry={e} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
