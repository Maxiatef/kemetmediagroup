"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ease } from "./motion";

export type PublicTestimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  photo: string;
  source: string;
};

/** Large rotating quote, one testimonial at a time, with arrows and dots. */
export default function Testimonials({ items }: { items: PublicTestimonial[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = items[i];

  useEffect(() => {
    if (items.length < 2 || paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % items.length), 7000);
    return () => clearInterval(id);
  }, [items.length, paused]);

  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);

  return (
    <div
      className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-white grid-bg-dark sm:px-14 sm:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="pointer-events-none absolute -top-10 left-6 font-[family-name:var(--font-display)] text-[16rem] leading-none text-white/[0.06] sm:left-12" aria-hidden>
        “
      </span>

      <div className="relative min-h-[260px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease }}
          >
            {t.rating > 0 && (
              <div className="flex gap-1 text-[20px]" aria-label={`${t.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span key={n} className={n <= t.rating ? "text-white" : "text-white/20"}>
                    ★
                  </span>
                ))}
              </div>
            )}
            <blockquote className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-[clamp(1.5rem,3vw,2.6rem)] font-medium leading-[1.25] tracking-[-0.02em]">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <span className="size-14 shrink-0 overflow-hidden rounded-full bg-white/10">
                {t.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.photo} alt="" className="size-full object-cover" />
                ) : (
                  <span className="grid size-full place-items-center text-[16px] font-semibold text-white/80">
                    {t.name
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
                  </span>
                )}
              </span>
              <span>
                <span className="block text-[17px] font-semibold">{t.name}</span>
                <span className="block text-[14px] text-white/60">
                  {[t.role, t.company].filter(Boolean).join(", ")}
                  {t.source && <span className="text-white/40">{t.role || t.company ? " · " : ""}{t.source}</span>}
                </span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {items.length > 1 && (
        <div className="relative mt-10 flex items-center justify-between gap-4">
          <div className="flex gap-2">
            {items.map((x, n) => (
              <button
                key={x.id}
                onClick={() => setI(n)}
                aria-label={`Show testimonial ${n + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-8 bg-white" : "w-1.5 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full bg-white/10 text-[18px] hover:bg-white hover:text-ink">
              ←
            </button>
            <button onClick={() => go(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full bg-white/10 text-[18px] hover:bg-white hover:text-ink">
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
