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
          <p className="font-bold text-foreground">Get to know Holy more</p>
          <ul className="flex flex-col items-center gap-3 sm:flex-row sm:gap-8">
            <li>
              <a
                href="https://wa.me/6285740876868"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.1.9.9-3-.2-.31a8.2 8.2 0 1 1 6.9 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.69c-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7.59.26 1.05.41 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"/></svg><span className="text-foreground/60">WhatsApp: </span>+6285740876868
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/holyprasetya_/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg><span className="text-foreground/60">Instagram: </span>@holyprasetya_
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/ignasius-holy-prasetya/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0"><path d="M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM3.2 8.75h3.5V21H3.2V8.75Zm6.2 0h3.35v1.68h.05c.47-.88 1.6-1.8 3.3-1.8 3.53 0 4.18 2.32 4.18 5.34V21h-3.5v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9.4V8.75Z" /></svg><span className="text-foreground/60">LinkedIn: </span>Ignasius Holy Prasetya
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
