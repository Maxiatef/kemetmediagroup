"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { contact, cta, locations, regions, services, socials } from "@/lib/data";
import { Arrow, SocialIcon } from "./ui";
import { offices } from "./Flags";
import { Ph } from "./Placeholder";

const company = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <SiteFooter />;
}

function SiteFooter() {
  const lenis = useLenis();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const leftX = useTransform(scrollYProgress, [0, 0.55], ["-30%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.55], ["30%", "0%"]);
  const rotate = useTransform(scrollYProgress, [0, 0.6], [-180, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.55], [0.4, 1]);
  const pillRotate = useTransform(scrollYProgress, [0, 0.55], [-14, -3]);
  return (
    <footer ref={ref} className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative overflow-hidden rounded-[28px] bg-ink text-white sm:rounded-[40px]">
        {/* Big CTA */}
        <Link
          href={cta.primary.href}
          aria-label={cta.primary.label}
          className="group relative block overflow-hidden border-b border-white/10 py-20 grid-bg-dark sm:py-28"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[120px]" />
          <div className="relative flex items-center justify-center gap-[2.5vw] px-4">
            <motion.span style={{ x: leftX }} className="display text-[clamp(2.75rem,8vw,7.5rem)] uppercase">
              Let&apos;s
            </motion.span>
            <motion.span
              style={{ rotate, scale }}
              className="grid aspect-square w-[clamp(2.75rem,6.8vw,6.5rem)] shrink-0 place-items-center rounded-full bg-white text-ink transition-colors duration-500 group-hover:bg-accent-2 group-hover:text-ink"
            >
              <Arrow className="w-[42%] transition-transform duration-500 group-hover:rotate-45" />
            </motion.span>
            <motion.span
              style={{ x: rightX, rotate: pillRotate }}
              className="display rounded-[clamp(14px,2vw,28px)] bg-gradient-to-br from-[#f4f5f6] via-[#c9cbcf] to-[#8a8d93] px-[0.18em] pb-[0.06em] pt-[0.1em] text-[clamp(2.75rem,8vw,7.5rem)] uppercase text-ink shadow-[0_0_60px_rgba(255,255,255,0.18)] ring-1 ring-white/40"
            >
              Work
            </motion.span>
          </div>
          <p className="relative mt-10 text-center text-[15px] text-white/60">{cta.primary.label}</p>
        </Link>

        {/* Columns */}
        <div className="grid gap-12 px-6 py-16 sm:px-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Image src="/img/logo-light.png" alt="Kemet" width={800} height={118} className="h-6 w-auto" />
            <p className="mt-6 max-w-xs text-[17px] font-medium leading-snug text-white/80">
              AI-powered marketing. Measurable growth.
            </p>
            <h4 className="mt-10 text-[15px] font-medium">Follow</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href === "#" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.href === "#" ? `${s.label}: link to add` : s.label}
                  className={`grid size-11 place-items-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white hover:text-ink ${
                    s.href === "#" ? "outline-1 outline-dashed outline-[#d4b400]" : ""
                  }`}
                >
                  <SocialIcon name={s.label} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[15px] font-medium">Services</h4>
            <ul className="mt-5 space-y-3 text-[15px] text-white/55">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[15px] font-medium">Company</h4>
            <ul className="mt-5 space-y-3 text-[15px] text-white/55">
              {company.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition-colors hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[15px] font-medium">Offices</h4>
            <ul className="mt-5 space-y-3 text-[15px] text-white/55">
              {locations.map((l) => {
                const Flag = offices.find((o) => o.code === l.code)?.Flag;
                return (
                  <li key={l.code} className="flex items-center gap-2.5">
                    {Flag && (
                      <span className="block h-[14px] w-[21px] shrink-0 overflow-hidden rounded-[3px]">
                        <Flag />
                      </span>
                    )}
                    {l.city}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 space-y-1.5 text-[15px]">
              <a href={`mailto:${contact.email}`} className="block text-white transition-colors hover:text-white/60">
                {contact.email}
              </a>
              <a href={contact.phoneHref} className="block text-white transition-colors hover:text-white/60">
                {contact.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Region selector (regional pages are a later stage) */}
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-6 py-5 text-[13px] text-white/50 sm:px-12">
          <span className="mr-2">Region:</span>
          {regions.map((r, i) => (
            <span
              key={r}
              className={`rounded-full px-3 py-1 ${i === 0 ? "bg-white text-ink" : "bg-white/10 text-white/70"}`}
              title={i === 0 ? undefined : "Regional page coming later"}
            >
              {r}
            </span>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-6 text-[13px] text-white/40 sm:flex-row sm:px-12">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              © {new Date().getFullYear()} {contact.company} All rights reserved.
            </span>
            <span>·</span>
            <Ph className="text-[12px]">Privacy Policy</Ph>
            <span>·</span>
            <Ph className="text-[12px]">Terms</Ph>
          </p>
          <button
            onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Back to top
            <Arrow className="size-3.5 -rotate-45" />
          </button>
        </div>
      </div>
    </footer>
  );
}
