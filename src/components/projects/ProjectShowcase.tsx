"use client";

import Image from "next/image";
import { ParallaxImage } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import type { Project } from "@/data/projects";

/**
 * One alternating editorial showcase. `large` (Huni, STRIDE — the published apps)
 * gets the most visual space. The item carries data-project so its own accent
 * applies instantly on hover while the page accent follows the active project.
 */
export default function ProjectShowcase({
  project,
  index,
  large,
  flip,
  onOpen,
}: {
  project: Project;
  index: number;
  large: boolean;
  flip: boolean;
  onOpen: (p: Project) => void;
}) {
  const appStore = project.links.find((l) => l.label === "App Store");

  return (
    <article
      id={`project-${project.id}`}
      data-showcase={project.id}
      data-project={project.accent === "default" ? undefined : project.accent}
      className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <Reveal className={`${large ? "lg:col-span-8" : "lg:col-span-7"} ${flip ? "lg:order-2" : ""}`}>
        <button
          type="button"
          onClick={() => onOpen(project)}
          data-cursor="view"
          aria-label={`Open ${project.name} case details`}
          className="relative block w-full overflow-hidden rounded-sm text-left"
          style={{ background: project.panel ?? "var(--border)" }}
        >
          <span className={`relative block ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
            {project.fit === "contain" ? (
              <Image
                src={project.image}
                alt={`${project.name} preview`}
                fill
                sizes={large ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 58vw, 100vw"}
                className={`object-contain ${project.lowRes ? "p-[22%]" : "p-8 sm:p-12"} transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.035]`}
              />
            ) : (
              <span className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.035]">
                <ParallaxImage
                  src={project.image}
                  alt={`${project.name} preview`}
                  sizes={large ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 58vw, 100vw"}
                  strength={4}
                />
              </span>
            )}
          </span>
          <span
            aria-hidden
            className="ax absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-700 group-hover:scale-x-100"
          />
        </button>
      </Reveal>

      <Reveal
        delay={0.1}
        className={`${large ? "lg:col-span-4" : "lg:col-span-5"} ${flip ? "lg:order-1" : ""}`}
      >
        <p className="meta">
          {String(index + 1).padStart(2, "0")} — {project.category}
        </p>
        <h3 className="display mt-4 text-5xl transition-transform duration-500 group-hover:-translate-y-1 sm:text-6xl">
          {project.name}
        </h3>
        <p className="meta mt-4 !normal-case !tracking-normal">{project.stack}</p>
        <p className="body-copy mt-6">{project.summary}</p>
        <p className="ax ink mt-5 text-sm font-medium">
          {project.role} <span className="text-muted">· {project.scope}</span>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {appStore && (
            <a
              href={appStore.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/a inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--lime)]"
            >
              App Store
              <span className="transition-transform duration-300 group-hover/a:-translate-y-0.5 group-hover/a:translate-x-0.5">↗</span>
            </a>
          )}
          {/* always visible on touch; revealed on hover/focus for pointer devices */}
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="ax meta inline-flex items-center gap-1 border-b border-[var(--fg)]/30 pb-0.5 transition-opacity hover:border-[var(--fg)] hover:text-fg [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100"
          >
            View case study ↗
          </button>
        </div>
      </Reveal>
    </article>
  );
}
