"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { gallery, projects, workFilters } from "@/lib/data";
import { ease } from "./motion";
import { Ph } from "./Placeholder";

type Item = {
  name: string;
  meta: string;
  categories: string[];
  image?: string;
  contain?: boolean;
  href?: string;
};

const items: Item[] = [
  ...projects.map((p) => ({
    name: p.name,
    meta: `${p.industry} · ${p.country}`,
    categories: p.categories,
    image: p.image,
    contain: p.imagePlaceholder,
    href: `/work/${p.slug}`,
  })),
  ...gallery.map((g) => ({ name: g.name, meta: g.type, categories: g.categories, image: g.image })),
];

/** All projects, filterable by service (filters from the content doc). */
export default function WorkGrid() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? items : items.filter((i) => i.categories.includes(filter));

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {workFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full px-4 py-2.5 text-[14px] transition-colors duration-300 ${
              filter === f ? "bg-ink text-white" : "bg-chip text-ink-2 hover:bg-[#e2e2df]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((g) => {
            const body = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#e2e2df]">
                  {g.image ? (
                    <Image
                      src={g.image}
                      alt={g.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className={`mono ${g.contain ? "object-contain p-10" : "object-cover"} group-hover:scale-105`}
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center border-2 border-dashed border-[#d4b400] bg-[#fff8cf] rounded-[28px] text-[14px] font-semibold text-[#5c4a00]">
                      To edit: project image
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
                  <h3 className="font-[family-name:var(--font-display)] text-[1.25rem] font-semibold tracking-[-0.02em]">{g.name}</h3>
                  <span className="text-right text-[14px] text-mute">
                    {g.meta.includes("[") ? <Ph>{g.meta}</Ph> : g.meta}
                  </span>
                </div>
              </>
            );
            return (
              <motion.div
                key={g.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease }}
                className="group"
              >
                {g.href ? <Link href={g.href}>{body}</Link> : body}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      {shown.length === 0 && (
        <p className="py-16 text-center text-[16px] text-mute">
          No projects in this category yet. <Ph>Add AI Automation case studies</Ph>
        </p>
      )}
    </>
  );
}
