import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProcessCards from "@/components/ProcessCards";
import ClosingCta from "@/components/ClosingCta";
import Faq from "@/components/Faq";
import { PhBadge } from "@/components/Placeholder";
import { Reveal, WordReveal } from "@/components/motion";
import { Arrow } from "@/components/ui";
import TagChip from "@/components/TagChip";
import { process, services } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Marketing Services | Kemet Marketing Solutions" },
  description: "AI-powered marketing strategy, media buying, creative, web, SEO and AI automation for businesses that want measurable growth.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Marketing Services Powered by AI"
        lead="Five services, one team. Pick the one you need now, or let us run your marketing from strategy to reporting."
      />

      <section className="container-x grid gap-4 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 2) * 0.1} className="h-full">
            <div className="group relative flex h-full flex-col rounded-[32px] bg-white p-2 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)]">
              <Link href={`/services/${s.slug}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[26px]">
                  {s.imagePlaceholder && <PhBadge label="service image" />}
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[13px] backdrop-blur">
                    ({s.index})
                  </span>
                </div>
                <div className="px-5 pt-5 sm:px-7 sm:pt-7">
                  <div className="flex items-start justify-between gap-6">
                    <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,2vw,2rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
                      {s.title}
                    </h2>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45 group-hover:bg-accent">
                      <Arrow className="size-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] text-ink-2/75">{s.short}</p>
                </div>
              </Link>
              <div className="mt-auto flex flex-wrap content-start gap-2 px-5 pb-5 pt-6 sm:px-7 sm:pb-7">
                {s.included.map((t) => (
                  <TagChip key={t.title} label={t.title} info={t.text} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <div className="pt-28 sm:pt-36" />
      <ProcessCards steps={process} title="How we work" />

      <section className="container-x pb-28 sm:pb-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-4">Common questions</p>
            <WordReveal text="Everything you need to know." className="h2-sub max-w-[24ch]" />
          </div>
          <Faq />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
