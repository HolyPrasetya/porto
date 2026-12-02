"use client";

import { useState } from "react";
import { TextReveal, Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Parallax";

const EMAIL = "ignasius.prasetya@binus.ac.id";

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
          <p className="meta mb-8 flex items-center gap-4">
            <span>07 / 07</span>
            <span className="h-px w-10 bg-[var(--border)]" />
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
                  <span className="meta text-fg">{s.label}</span>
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
        <p className="meta mt-6">WhatsApp +6285740876868 · Instagram @holyprasetya_</p>
      </div>
    </section>
  );
}
