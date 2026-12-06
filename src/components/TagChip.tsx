"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ease } from "./motion";

/** What each service tag means, in plain words. */
export const tagInfo: Record<string, string> = {
  // Marketing Planning & Strategy
  Strategy: "A clear plan for where your brand should compete, who to reach and which channels to use.",
  "Brand Identity": "How your brand looks, sounds and positions itself so people recognize and trust it.",
  Communication: "Messaging that says the right thing to the right audience, consistently across every channel.",
  Research: "Market, competitor and audience analysis to find where demand is and where it is being missed.",
  Consultation: "Working sessions with our strategists to review your marketing and plan the next steps.",
  // Media Buying & Performance Marketing
  "AI Ad Optimization": "AI monitors your ads in real time to cut wasted spend and improve results on every platform.",
  "Programmatic Buying": "Automated ad buying across display, CTV/OTT and native ads to reach the right people at the right time.",
  "Performance Campaigns": "Campaigns built around measurable goals like leads, sales, cost per acquisition and return on ad spend.",
  "Multi-Channel": "Coordinated placements across Meta, Google, TikTok, LinkedIn, YouTube and traditional media like TV, radio and print.",
  "Budget Efficiency": "Spend control and budget optimization so every dollar goes where it performs best.",
  // Branding & Creative Direction
  "Creative Direction": "The big idea, visual theme and creative route that give your campaigns a stronger message.",
  Copywriting: "Headlines, ad copy and messaging written to communicate clearly and convert.",
  "Social & Print": "Ad creatives, social media visuals and print materials that stay consistent with your brand.",
  "Video Production": "Reels, stories and branded videos made for each platform and audience.",
  "Web & UI/UX": "Website and landing page design and development, mobile-friendly and built to convert.",
  // SEO & Growth Optimization
  "Technical SEO": "Fixing site speed, indexing, crawlability, metadata and Core Web Vitals so search engines can rank you.",
  "Keyword Mapping": "Finding the high-intent searches your customers use and matching them to the right pages.",
  AEO: "Answer Engine Optimization: structuring content and FAQs so search and voice assistants can quote you directly.",
  GEO: "Generative Engine Optimization: helping AI tools like ChatGPT and Google AI describe and recommend your business accurately.",
  "Content SEO": "Content planned and written to rank in search and answer your audience's real questions.",
  Analytics: "Dashboards and conversion tracking that show exactly what is working and where to improve.",
};

/** A tag pill. Click it to open a small card explaining what the tag means. */
export default function TagChip({ label, info: infoProp }: { label: string; info?: string }) {
  const [pos, setPos] = useState<{ left: number; bottom: number } | null>(null);
  const ref = useRef<HTMLSpanElement>(null);
  const popRef = useRef<HTMLSpanElement>(null);
  const info = infoProp ?? tagInfo[label];
  const open = pos !== null;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!ref.current?.contains(t) && !popRef.current?.contains(t)) setPos(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPos(null);
    const onScroll = () => setPos(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);

  if (!info) {
    return <span className="inline-flex h-9 items-center rounded-full bg-chip px-4 text-[13px] text-ink-2">{label}</span>;
  }

  const toggle = () => {
    if (open) return setPos(null);
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const width = Math.min(280, window.innerWidth * 0.8);
    const left = Math.max(12, Math.min(r.left, window.innerWidth - width - 12));
    setPos({ left, bottom: window.innerHeight - r.top + 8 });
  };

  return (
    <span ref={ref} className="relative inline-flex">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] transition-colors duration-300 ${
          open ? "bg-ink text-white" : "bg-chip text-ink-2 hover:bg-[#e2e2df]"
        }`}
      >
        {label}
        <span
          className={`grid size-4 place-items-center rounded-full text-[10px] font-semibold ${open ? "bg-white/20" : "bg-ink/10"}`}
          aria-hidden
        >
          ?
        </span>
      </button>
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {pos && (
              <motion.span
                ref={popRef}
                role="tooltip"
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.3, ease }}
                style={{ left: pos.left, bottom: pos.bottom }}
                className="fixed z-[100] block w-[min(280px,80vw)] rounded-2xl bg-ink p-4 text-left text-[13.5px] leading-relaxed text-white shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
              >
                <span className="mb-1 block text-[14px] font-semibold">{label}</span>
                {info}
              </motion.span>
            )}
          </AnimatePresence>,
          document.body
        )}
    </span>
  );
}
