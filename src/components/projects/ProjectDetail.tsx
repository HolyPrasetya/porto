"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/data/projects";

export default function ProjectDetail({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
      prev?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} details`}
            data-project={project.accent === "default" ? undefined : project.accent}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto bg-[var(--bg)] sm:rounded-md"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg)]/90 text-xl shadow ring-1 ring-[var(--border)]"
            >
              ×
            </button>

            <div
              className="relative aspect-[16/8] w-full"
              style={{ background: project.panel ?? "var(--border)" }}
            >
              <Image
                src={project.image}
                alt={`${project.name} preview`}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className={`${project.fit === "contain" ? (project.lowRes ? "object-contain p-[12%]" : "object-contain p-6") : "object-cover"} ${project.position ?? ""}`}
              />
            </div>

            <div className="grid gap-10 p-6 sm:p-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="meta">{project.category} — {project.year}</p>
                <h3 className="display mt-3 text-4xl sm:text-5xl">{project.name}</h3>
                <p className="ax ink mt-4 font-medium">{project.role}</p>
                <p className="mt-1 text-sm text-muted">{project.scope}</p>

                {project.links.length > 0 && (
                  <ul className="mt-8 flex flex-wrap gap-3">
                    {project.links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--lime)]"
                        >
                          {l.label}
                          <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="md:col-span-7">
                <p className="body-copy">{project.description}</p>

                {project.metrics && (
                  <dl className="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-2">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="meta">{m.label}</dt>
                        <dd className="mt-2 flex flex-wrap items-baseline gap-x-3">
                          <span className="font-display text-lg text-muted line-through decoration-1">{m.from}</span>
                          <span aria-label="reduced to" className="ax ink">→</span>
                          <span className="display text-3xl sm:text-4xl">{m.to}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {project.did && (
                  <>
                    <p className="meta-lg mb-2 mt-10">What I did</p>
                    <ol className="border-t border-line">
                      {project.did.map((d, i) => (
                        <li key={d.area} className="grid gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[2.5rem_1fr]">
                          <span className="meta pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                          <div>
                            <p className="font-display text-lg font-bold">{d.area}</p>
                            <p className="body-copy mt-1 text-[0.95rem]">{d.text}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </>
                )}

                {!project.did && (
                  <>
                    <p className="meta-lg mb-3 mt-10">Highlights</p>
                    <ul className="space-y-2">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden className="ax ink">—</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <p className="meta mb-3 mt-10">Tech stack</p>
                <p className="font-mono text-sm leading-relaxed">{project.tech.join("  /  ")}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
