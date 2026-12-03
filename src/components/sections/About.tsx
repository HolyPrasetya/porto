"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";

const stats = [
  { value: 2, suffix: "", decimals: 0, label: "Published papers" },
  { value: 6, suffix: "+", decimals: 0, label: "iOS projects" },
  { value: 3.6, suffix: "", decimals: 2, label: "GPA / 4.00" },
];

const skillGroups = [
  {
    title: "iOS Development",
    items: [
      "Swift & SwiftUI",
      "ARKit, RealityKit, RoomPlan",
      "MapKit, App Intents",
      "Multipeer Connectivity, Wi-Fi Aware, WebRTC",
      "Xcode, GitHub",
    ],
  },
  {
    title: "Product & Design",
    items: [
      "Product requirements (PRD)",
      "UI/UX design: Figma, Sketch",
      "Agile: Jira, Confluence, Miro, Kanban",
      "Sprint planning & product pitching",
    ],
  },
  {
    title: "Other skills",
    items: [
      "Python, C, MySQL",
      "Machine learning: CNN, DINO-ViT, Grad-CAM++",
      "Flutter & Android Studio",
      "Unity (C#)",
      "HTML, CSS, JavaScript, React",
    ],
  },
];

// Hidden for now; flip to true to show the soft skills line again.
const SHOW_SOFT_SKILLS = false;

const soft = [
  "Leadership",
  "Collaboration",
  "Communication",
  "Critical thinking",
  "Problem solving",
  "Adaptability",
  "Creativity",
];

// Most used first.
const tools = [
  ["Xcode", "Xcode.png"],
  ["SwiftUI", "swiftUI.png"],
  ["Figma", "figma.png"],
  ["Python", "python.png"],
  ["Flutter", "flutter.png"],
  ["Android Studio", "android-studio.png"],
  ["Unity", "unity.png"],
  ["C", "c-lang.png"],
  ["MySQL", "mysql.png"],
  ["React", "react.png"],
  ["JavaScript", "javascript.png"],
  ["HTML5", "html5.png"],
  ["CSS3", "css3.png"],
  ["Sketch", "sketch.webp"],
];

const education = [
  { school: "BINUS University @Semarang", logo: "binus.png", detail: "Computer Science · GPA 3.60/4.00", period: "Aug 2023 – Aug 2027 · Final-year student" },
  { school: "SMA Regina Pacis Surakarta", logo: "sma-regina-pacis.png" },
  { school: "SMP PL Bintang Laut Surakarta", logo: "smp-bintang-laut.png" },
];

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeader n="01" label="About" title="Turning complex problems into meaningful digital experiences." />

        <div className="mt-20 grid gap-14 lg:grid-cols-12">
          {/* left: portrait + metadata */}
          <aside className="lg:col-span-4">
            <Reveal>
              <div className="relative aspect-[4/5] max-w-xs overflow-hidden rounded-sm bg-[var(--border)] lg:max-w-none">
                <Image
                  src="/profile.jpg"
                  alt="Ignasius Holy Prasetya"
                  fill
                  sizes="(min-width: 1024px) 30vw, 320px"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-5">
                {education.map((e) => (
                  <li key={e.school} className="flex items-start gap-3">
                    <span className="relative mt-0.5 h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-[var(--border)]">
                      <Image src={`/images/education/${e.logo}`} alt="" fill sizes="36px" className="object-contain p-1" />
                    </span>
                    <span className="text-sm leading-snug">
                      <span className="block font-medium">{e.school}</span>
                      {e.detail && <span className="block text-muted">{e.detail}</span>}
                      {e.period && <span className="meta mt-1 block !normal-case !tracking-normal">{e.period}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>

          {/* right: story, stats, skills */}
          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="body-copy text-lg">
                I&apos;m a 21-year-old Computer Science undergraduate at BINUS University with a
                strong interest in building meaningful digital products at the intersection of
                technology, design, and innovation.
              </p>
              <p className="body-copy mt-5 text-lg">
                My experience spans iOS development, product management, UI/UX design, and applied
                research. Through projects ranging from AR-powered applications to real-time
                communication systems, I enjoy turning complex problems into practical,
                user-centered solutions.
              </p>
              <p className="body-copy mt-5 text-lg">
                Beyond technology, my journey in Taekwondo has shaped my discipline, leadership,
                and commitment to continuous improvement.
              </p>
            </Reveal>

            <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="meta order-2 mt-2">{s.label}</dt>
                  <dd className="display text-5xl sm:text-6xl">
                    <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals} />
                  </dd>
                </div>
              ))}
            </dl>

            {/* skills: hover/focus a category to see its technologies */}
            <div className="mt-20">
              <p className="meta mb-6">Technical skills</p>
              <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <ul role="tablist" aria-label="Skill categories">
                  {skillGroups.map((g, i) => (
                    <li key={g.title}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={active === i}
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        className={`display flex w-full items-baseline justify-between border-b border-line py-4 text-left text-2xl transition-colors sm:text-3xl ${
                          active === i ? "text-fg" : "text-fg/35 hover:text-fg/70"
                        }`}
                      >
                        {g.title}
                        <span className="meta">{String(i + 1).padStart(2, "0")}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <ul role="tabpanel" aria-live="polite" className="space-y-2.5 py-4 text-muted">
                  {skillGroups[active].items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden className="ax ink">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {SHOW_SOFT_SKILLS && (
            <div className="mt-16">
              <p className="meta mb-4">Soft skills</p>
              <p className="text-lg leading-relaxed">{soft.join("  ·  ")}</p>
            </div>
            )}

            <div className="mt-16">
              <p className="meta mb-5">Tools & software, most used first</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-4">
                {tools.map(([name, file]) => (
                  <li key={name} className="flex items-center gap-2 text-sm">
                    <span className="relative h-5 w-5">
                      <Image src={`/images/tools/${file}`} alt="" fill sizes="20px" className="object-contain" />
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
