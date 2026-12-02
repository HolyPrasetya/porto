"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const softSkills = [
  "Organization",
  "Teamwork",
  "Time Management",
  "Leadership",
  "Coaching",
  "Creativity",
  "Communication",
  "Discipline",
  "Adaptability",
];

const skillGroups = [
  {
    title: "Core",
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
      "UI/UX design (Figma, Sketch)",
      "Agile: Jira, Confluence, Miro, Kanban",
      "Sprint planning & product pitching",
    ],
  },
  {
    title: "Additional Technologies",
    items: [
      "Python, C, MySQL",
      "Machine learning (CNN, DINO-ViT, Grad-CAM++)",
      "Flutter & Android Studio",
      "Unity (C#)",
      "Web basics (HTML, CSS, JavaScript, React)",
    ],
  },
];

// Ordered from most to least used.
const tools = [
  { name: "Xcode", logo: "/images/tools/Xcode.png" },
  { name: "SwiftUI", logo: "/images/tools/swiftUI.png" },
  { name: "Figma", logo: "/images/tools/figma.png" },
  { name: "Python", logo: "/images/tools/python.png" },
  { name: "Flutter", logo: "/images/tools/flutter.png" },
  { name: "Android Studio", logo: "/images/tools/android-studio.png" },
  { name: "Unity", logo: "/images/tools/unity.png" },
  { name: "C", logo: "/images/tools/c-lang.png" },
  { name: "MySQL", logo: "/images/tools/mysql.png" },
  { name: "React", logo: "/images/tools/react.png" },
  { name: "JavaScript", logo: "/images/tools/javascript.png" },
  { name: "HTML5", logo: "/images/tools/html5.png" },
  { name: "CSS3", logo: "/images/tools/css3.png" },
  { name: "Sketch", logo: "/images/tools/sketch.webp" },
];

const stats = [
  { value: "2", label: "Paper publications" },
  { value: "6+", label: "iOS projects developed" },
  { value: "5+", label: "Academic competitions" },
  { value: "3.60", label: "GPA / 4.00" },
];

const education = [
  {
    school: "SMP PL Bintang Laut Surakarta",
    logo: "/images/education/smp-bintang-laut.png",
  },
  {
    school: "SMA Regina Pacis Surakarta",
    logo: "/images/education/sma-regina-pacis.png",
  },
  {
    school: "BINUS University @Semarang",
    logo: "/images/education/binus.png",
    detail: "B.Sc. Computer Science · GPA 3.60/4.00",
    period: "Sep 2023 – Sep 2027 (expected) · Final-year student",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-32">
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-accent font-semibold mb-3"
        >
          About Me
        </motion.p>

        <div className="grid md:grid-cols-[1fr_minmax(0,260px)] gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Hi, I&apos;m Ignasius Holy Prasetya.
            </h2>
            <p className="mt-6 max-w-2xl text-muted text-lg leading-relaxed">
              I&apos;m a 21-year-old Computer Science undergraduate at BINUS
              University with a strong interest in building meaningful digital
              products at the intersection of technology, design, and
              innovation.
            </p>
            <p className="mt-4 max-w-2xl text-muted text-lg leading-relaxed">
              My experience spans iOS development, product management, UI/UX
              design, and applied research. Through projects ranging from
              AR-powered applications to real-time communication systems, I
              enjoy turning complex problems into practical, user-centered
              solutions.
            </p>
            <p className="mt-4 max-w-2xl text-muted text-lg leading-relaxed">
              Beyond technology, my journey in Taekwondo has shaped my
              discipline, leadership, and commitment to continuous
              improvement.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full max-w-[260px] mx-auto md:mx-0"
          >
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <Image
                src="/profile.jpg"
                alt="Ignasius Holy Prasetya"
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex justify-center md:justify-start gap-3">
              <a
                href="https://www.instagram.com/holyprasetya_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted hover:text-foreground hover:border-accent/50 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ignasius-holy-prasetya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted hover:text-foreground hover:border-accent/50 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3.2 8.75h3.5V21H3.2V8.75Zm6.2 0h3.35v1.68h.05c.47-.88 1.6-1.8 3.3-1.8 3.53 0 4.18 2.32 4.18 5.34V21h-3.5v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9.4V8.75Z" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 border-y border-white/10 py-10"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl sm:text-4xl font-extrabold text-accent">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <h3 className="font-bold uppercase tracking-wide text-sm mb-6">
            Technical Skills
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group, i) => (
              <div
                key={group.title}
                className={`rounded-2xl border bg-white/[0.03] p-6 ${
                  i === 0 ? "border-accent/40" : "border-white/10"
                }`}
              >
                <h4 className="font-bold text-foreground">{group.title}</h4>
                <ul className="mt-4 space-y-2 text-muted">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-accent">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <h3 className="font-bold uppercase tracking-wide text-sm mb-4">
            Soft Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Tools */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <h3 className="font-bold uppercase tracking-wide text-sm mb-4">
            Tools &amp; Software
          </h3>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <span
                key={tool.name}
                title={tool.name}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium"
              >
                <span className="relative h-5 w-5 shrink-0">
                  <Image
                    src={tool.logo}
                    alt=""
                    fill
                    sizes="20px"
                    className="object-contain"
                  />
                </span>
                {tool.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <h3 className="font-bold uppercase tracking-wide text-sm mb-4">
            Education Journey
          </h3>
          <ol className="flex flex-col sm:flex-row gap-6 sm:gap-10">
            {education.map((step) => (
              <li
                key={step.school}
                className="flex items-center gap-3 text-muted"
              >
                <span className="relative h-10 w-10 shrink-0 rounded-full overflow-hidden bg-white/90 ring-1 ring-white/10">
                  <Image
                    src={step.logo}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-contain p-1"
                  />
                </span>
                <span className="flex flex-col">
                  <span>{step.school}</span>
                  {"detail" in step && (
                    <span className="text-sm text-foreground/80">{step.detail}</span>
                  )}
                  {"period" in step && (
                    <span className="text-xs text-accent">{step.period}</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
