"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useTransform, type MotionValue } from "framer-motion";

type Ripple = { x: number; y: number; r: number; a: number };

/**
 * Hero portrait. Moving the cursor over it "scratches" the graduation photo
 * away like wiping water off glass, revealing the Taekwondo photo with
 * expanding ripples. Scrolling turns the photo black & white and signs it.
 */
export default function HeroPortrait({
  progress,
  reduce,
}: {
  progress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  const gray = useTransform(progress, [0.1, 0.55], [0, 1]);
  const filter = useMotionTemplate`grayscale(${gray})`;
  const sigClip = useTransform(progress, [0.5, 0.92], [100, 0]);
  const sigPath = useTransform(sigClip, (v) => `inset(-5% ${v}% -5% -5%)`);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv || reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches && !("ontouchstart" in window)) return;

    const ctx = cv.getContext("2d")!;
    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d", { willReadFrequently: true })!;
    // Mask lives at 1/2 resolution: blobs merge like metaballs once thresholded.
    const K = 0.5;
    const thr = document.createElement("canvas");
    const thrCtx = thr.getContext("2d")!;
    const rimCv = document.createElement("canvas");
    const rimCtx = rimCv.getContext("2d")!;
    let thrData: ImageData;
    let rimData: ImageData;
    const img = new window.Image();
    let loaded = false;
    img.onload = () => (loaded = true);
    img.src = "/hero-taekwondo.jpg";

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      const mw = Math.max(2, Math.round(w * K));
      const mh = Math.max(2, Math.round(h * K));
      for (const c of [mask, thr, rimCv]) {
        c.width = mw;
        c.height = mh;
      }
      thrData = thrCtx.createImageData(mw, mh);
      rimData = rimCtx.createImageData(mw, mh);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.setTransform(K, 0, 0, K, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const ripples: Ripple[] = [];
    let last: { x: number; y: number } | null = null;
    let lastRipple = 0;
    let lastMove = 0;
    let raf = 0;
    let running = false;
    let hovering = false;

    const draw = (t: number) => {
      // Fade the scratch mask slowly, so the old photo "heals" like water settling.
      mctx.globalCompositeOperation = "destination-out";
      mctx.fillStyle = `rgba(0,0,0,${hovering ? 0.012 : 0.04})`;
      mctx.fillRect(0, 0, w, h);
      mctx.globalCompositeOperation = "source-over";

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      if (loaded) {
        // object-cover, anchored to the top (same framing as the base photo)
        const s = Math.max(w / img.width, h / img.height);
        const dw = img.width * s;
        const dh = img.height * s;
        ctx.drawImage(img, (w - dw) / 2, 0, dw, dh);
        // Threshold the soft mask -> liquid blobs with a smooth edge + glassy rim.
        const src = mctx.getImageData(0, 0, mask.width, mask.height).data;
        const o = thrData.data;
        const rm = rimData.data;
        for (let i = 0; i < src.length; i += 4) {
          const a = src[i + 3] / 255;
          let v = (a - 0.36) / 0.14;
          v = v < 0 ? 0 : v > 1 ? 1 : v;
          v = v * v * (3 - 2 * v);
          const rim = Math.max(0, 1 - Math.abs(a - 0.43) / 0.07);
          o[i] = o[i + 1] = o[i + 2] = 255;
          o[i + 3] = v * 255;
          rm[i] = rm[i + 1] = rm[i + 2] = 255;
          rm[i + 3] = rim * 150;
        }
        thrCtx.putImageData(thrData, 0, 0);
        rimCtx.putImageData(rimData, 0, 0);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(thr, 0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(rimCv, 0, 0, w, h);
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const p = ripples[i];
        p.r += 1.6;
        p.a *= 0.955;
        if (p.a < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = `rgba(255,255,255,${p.a * 0.85})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(255,255,255,${p.a * 0.45})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (ripples.length === 0 && t - lastMove > (hovering ? 4000 : 2400)) {
        mctx.clearRect(0, 0, w, h);
        ctx.clearRect(0, 0, w, h);
        running = false;
        return;
      }
      raf = requestAnimationFrame(draw);
    };
    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };

    const stamp = (x: number, y: number, speed: number) => {
      const R = (80 + Math.min(speed, 60) * 1.2) * (1 + 0.12 * Math.sin(performance.now() / 110));
      const g = mctx.createRadialGradient(x, y, 0, x, y, R);
      g.addColorStop(0, "rgba(255,255,255,0.9)");
      g.addColorStop(0.6, "rgba(255,255,255,0.55)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      mctx.fillStyle = g;
      mctx.beginPath();
      mctx.arc(x, y, R, 0, Math.PI * 2);
      mctx.fill();
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const now = performance.now();
      lastMove = now;
      hovering = true;
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.ceil(dist / 14));
        for (let i = 1; i <= steps; i++) {
          stamp(last.x + (dx * i) / steps, last.y + (dy * i) / steps, dist);
        }
      } else {
        stamp(x, y, 0);
      }
      last = { x, y };
      if (now - lastRipple > 90) {
        lastRipple = now;
        ripples.push({ x, y, r: 8, a: 0.9 });
        if (ripples.length > 14) ripples.shift();
      }
      start();
    };
    const onLeave = () => {
      last = null;
      hovering = false;
      lastMove = performance.now();
      start();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  return (
    <div className="relative">
      <div
        ref={box}
        className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--border)] touch-pan-y"
      >
        <motion.div className="absolute inset-0" style={reduce ? undefined : { filter }}>
          <Image
            src="/hero-portrait.jpg"
            alt="Portrait of Ignasius Holy Prasetya"
            fill
            priority
            sizes="(min-width: 1024px) 448px, 90vw"
            className="object-cover object-top"
          />
          <canvas
            ref={canvas}
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        </motion.div>
        {!reduce && <div className="pointer-events-none absolute inset-0 bg-black/10" />}
      </div>
      {/* Signature sits on the whole composition: overlaps the portrait's bottom-right
          corner and runs onto the page background beside/below it. */}
      {!reduce && (
        <motion.img
          src="/holpras-signature.svg"
          alt=""
          aria-hidden
          draggable={false}
          className="pointer-events-none absolute -bottom-[13%] -right-[4%] lg:-right-[8%] z-10 w-[80%] max-w-none drop-shadow-[0_1px_0_rgba(23,23,23,0.35)]"
          style={{ clipPath: sigPath }}
        />
      )}
    </div>
  );
}
