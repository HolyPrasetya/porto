"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeader from "@/components/layout/SectionHeader";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import ProjectDetail from "@/components/projects/ProjectDetail";
import { Reveal } from "@/components/motion/Reveal";
import { allProjects, featured, more, type Project } from "@/data/projects";

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const root = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(null), []);

  // Experience previews open the same detail view.
  useEffect(() => {
    const on = (e: Event) => {
      const p = allProjects.find((x) => x.id === (e as CustomEvent<string>).detail);
      if (p) setOpen(p);
    };
    window.addEventListener("holpras:open-project", on);
    return () => window.removeEventListener("holpras:open-project", on);
  }, []);

  // The page accent follows the featured project crossing the middle of the viewport.
  useEffect(() => {
    const html = document.documentElement;
    const els = root.current?.querySelectorAll<HTMLElement>("[data-showcase]");
    if (!els?.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const proj = (e.target as HTMLElement).dataset.project;
            if (proj) html.dataset.project = proj;
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => obs.observe(el));

    // Return to the neutral accent once the featured block is out of view.
    const zone = root.current?.querySelector<HTMLElement>("[data-featured-zone]");
    const reset = zone
      ? new IntersectionObserver(
          ([e]) => {
            if (!e.isIntersecting) delete html.dataset.project;
          },
          { rootMargin: "0px" },
        )
      : null;
    if (zone) reset?.observe(zone);
    return () => {
      obs.disconnect();
      reset?.disconnect();
      delete html.dataset.project;
    };
  }, []);

  return (
    <section id="projects" ref={root} className="section border-t border-line">
      <div className="wrap">
        <SectionHeader n="03" label="Projects" title="Selected works." />

        <div data-featured-zone className="mt-20 space-y-28 lg:space-y-40">
          {featured.map((p, i) => (
            <ProjectShowcase
              key={p.id}
              project={p}
              index={i}
              large={i < 2}
              flip={i % 2 === 1}
              onOpen={setOpen}
            />
          ))}
        </div>

        <div className="mt-32 lg:mt-48">
          <Reveal>
            <p className="meta-lg mb-6">More projects</p>
          </Reveal>
          <ul className="border-t border-line">
            {more.map((p, i) => (
              <li key={p.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpen(p)}
                  className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 text-left transition-colors md:grid-cols-[4rem_1.2fr_1fr_1fr_auto]"
                >
                  <span className="meta">{String(i + 5).padStart(2, "0")}</span>
                  <span className="display text-2xl transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                    {p.name}
                  </span>
                  <span className="col-start-2 text-sm text-muted md:col-start-auto">{p.role}</span>
                  <span className="meta col-start-2 !normal-case !tracking-normal md:col-start-auto">
                    {p.stack}
                  </span>
                  <span className="meta col-start-3 row-start-1 flex items-center gap-3 md:col-start-auto md:row-start-auto">
                    {p.year}
                    <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ProjectDetail project={open} onClose={close} />
    </section>
  );
}
