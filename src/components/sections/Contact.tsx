"use client";

import { useState } from "react";
import { TextReveal, Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Parallax";

const EMAIL = "ignasius.prasetya@binus.ac.id";

const icons: Record<string, React.ReactNode> = {
  Email: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  LinkedIn: (<svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3.2 8.75h3.5V21H3.2V8.75Zm6.2 0h3.35v1.68h.05c.47-.88 1.6-1.8 3.3-1.8 3.53 0 4.18 2.32 4.18 5.34V21h-3.5v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9.4V8.75Z" /></svg>),
  GitHub: (<svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>),
  Instagram: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg>),
  WhatsApp: (<svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.1.9.9-3-.2-.31a8.2 8.2 0 1 1 6.9 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.69c-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7.59.26 1.05.41 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" /></svg>),
};

const socials = [
  { label: "Email", href: `mailto:${EMAIL}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ignasius-holy-prasetya/" },
  { label: "GitHub", href: "https://github.com/HolyPrasetya" },
  { label: "Instagram", href: "https://www.instagram.com/holyprasetya_/" },
  { label: "WhatsApp", href: "https://wa.me/6285740876868" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <section id="contact" className="section border-t border-line">
      <div className="wrap">
        <Reveal>
          <p className="meta-lg mb-8 flex items-center gap-4">
            <span>07 / 07</span>
            <span className="h-px w-12 bg-[var(--fg)]/25" />
            <span>Contact</span>
          </p>
        </Reveal>

        <TextReveal
          text="Let's create something meaningful."
          as="h2"
          className="display text-[clamp(3rem,10vw,9.5rem)]"
        />

        <Reveal delay={0.1}>
          <p className="body-copy mt-10 text-xl">
            Have an idea worth building? Let&apos;s make it happen.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-7 py-4 font-medium text-[var(--bg)] transition-opacity hover:opacity-85"
              >
                Get in touch
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={copy}
              className="rounded-full border border-[var(--fg)]/25 px-6 py-4 text-sm font-medium transition-colors hover:border-[var(--fg)]"
            >
              {copied ? "Copied ✓" : `Copy email`}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
            <p className="meta flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Open to opportunities
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <ul className="mt-20 grid border-t border-line sm:grid-cols-2 lg:grid-cols-5">
            {socials.map((s) => (
              <li key={s.label} className="border-b border-line sm:border-r sm:last:border-r-0 lg:border-b-0">
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-1 py-6 sm:px-5"
                >
                  <span className="flex items-center gap-3">
                    {icons[s.label]}
                    <span className="meta text-fg">{s.label}</span>
                  </span>
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
