"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight"
        >
          Let&apos;s work together
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-muted text-lg"
        >
          Have a question, feedback, or an opportunity you’d like to discuss? I’d love to hear from you. Feel free to send me an email, and I’ll get back to you as soon as possible..
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          href="mailto:ignasius.prasetya@binus.ac.id"
          className="inline-block mt-8 rounded-full bg-accent text-white font-semibold px-6 py-3 hover:brightness-110 transition"
        >
          Contact me
        </motion.a>
      </div>

      <footer className="mx-auto mt-32 max-w-6xl border-t border-white/10 px-6 pt-10 text-sm text-muted">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <p className="font-bold text-foreground">Holy&apos;s Portfolio</p>
          <ul className="flex flex-col items-center gap-3 sm:flex-row sm:gap-8">
            <li>
              <a
                href="https://wa.me/6285740876868"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                <span className="text-foreground/60">WhatsApp: </span>+6285740876868
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/holyprasetya_/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                <span className="text-foreground/60">Instagram: </span>@holyprasetya_
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/ignasius-holy-prasetya/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                <span className="text-foreground/60">LinkedIn: </span>Ignasius Holy Prasetya
              </a>
            </li>
          </ul>
        </div>
        <p className="mt-8 pb-8 text-center text-xs">
          &copy; {new Date().getFullYear()} Holpras. All rights reserved.
        </p>
      </footer>
    </section>
  );
}
