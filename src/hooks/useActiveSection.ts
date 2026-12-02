"use client";

import { useEffect, useState } from "react";

/** One IntersectionObserver that reports which section crosses the middle of the viewport. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  const key = ids.join("|");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    key.split("|").forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [key]);

  return active;
}

/** True on devices with a real hover pointer (not touch). */
export function useCanHover() {
  const [can, setCan] = useState(false);
  useEffect(() => {
    setCan(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);
  return can;
}

/** Becomes true once the intro has finished (or immediately if it was already seen). */
export function useBooted() {
  const [booted, setBooted] = useState(false);
  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("holpras-boot");
    } catch {}
    if (seen) {
      setBooted(true);
      return;
    }
    const on = () => setBooted(true);
    window.addEventListener("holpras:boot", on, { once: true });
    const fallback = setTimeout(on, 2200);
    return () => {
      window.removeEventListener("holpras:boot", on);
      clearTimeout(fallback);
    };
  }, []);
  return booted;
}
