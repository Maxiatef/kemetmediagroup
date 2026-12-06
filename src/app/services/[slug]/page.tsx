import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ParallaxImage from "@/components/ParallaxImage";
import ClosingCta from "@/components/ClosingCta";
import TagChip from "@/components/TagChip";
import { PhBadge } from "@/components/Placeholder";
import { Reveal, WordReveal } from "@/components/motion";
import { Arrow, PillButton } from "@/components/ui";
import { projects, services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return { title: "Service" };
  return {
    title: s.metaTitle ? { absolute: s.metaTitle } : s.title,
    description: s.metaDescription ?? s.intro,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = services.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const s = services[i];
  const next = services[(i + 1) % services.length];
  const related = projects.find((p) => p.slug === s.relatedProject);

  return (
    <>
      <PageHeader eyebrow={`Service (${s.index}) · ${s.title}`} title={s.headline} lead={s.intro} />

      <section className="container-x">
        <Reveal className="mb-6 flex flex-wrap gap-2">
          {s.included.map((t) => (
            <TagChip key={t.title} label={t.title} info={t.text} />
          ))}
        </Reveal>
        <div className="relative">
          {s.imagePlaceholder && <PhBadge label="service image" />}
          <ParallaxImage src={s.image} alt={s.title} />
        </div>
      </section>

      {/* What's included */}
      <section className="container-x grid gap-12 py-28 sm:py-36 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow mb-4">What&apos;s included</p>
          <WordReveal text="Everything in one team." className="h2-sub max-w-[24ch]" />
        </div>
        <ul className="border-t border-line">
          {s.included.map((b, k) => (
            <Reveal key={b.title} delay={k * 0.05} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[3rem_1fr]">
              <span className="pt-1 text-[14px] text-mute">0{k + 1}</span>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.2rem,1.8vw,1.6rem)] font-semibold tracking-[-0.02em]">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-relaxed text-ink-2/80">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* How it works (AI Automation only) */}
      {s.howItWorks && (
        <section className="container-x pb-28 sm:pb-36">
          <div className="mb-12">
            <p className="eyebrow mb-4">How it works</p>
            <WordReveal text="From your lead flow to a working agent." className="h2-sub max-w-[24ch]" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {s.howItWorks.map((h, k) => (
              <Reveal key={h.title} delay={k * 0.07} className="flex min-h-[220px] flex-col justify-between rounded-[28px] bg-[#1b1b1b] p-7 text-white">
                <span className="text-[14px] text-white/60">Step 0{k + 1}</span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[1.5rem] font-semibold tracking-[-0.03em]">{h.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/70">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {s.note && (
            <Reveal className="mt-3 rounded-[28px] bg-white p-7 ring-1 ring-line sm:p-9">
              <h3 className="font-[family-name:var(--font-display)] text-[1.4rem] font-semibold tracking-[-0.02em]">{s.note.title}</h3>
              <p className="mt-2 max-w-3xl text-[16px] leading-relaxed text-ink-2/80">{s.note.text}</p>
            </Reveal>
          )}
        </section>
      )}

      {/* Best for + related case study */}
      <section className="container-x grid gap-3 pb-28 sm:pb-36 lg:grid-cols-2">
        <Reveal className="flex flex-col justify-between gap-10 rounded-[32px] bg-ink p-8 text-white sm:p-12">
          <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-white/50">Best for</p>
          <p className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
            {s.bestFor}
          </p>
          <div>
            <PillButton href={s.cta.href} variant="light">
              {s.cta.label}
            </PillButton>
          </div>
        </Reveal>
        {related && (
          <Reveal delay={0.1}>
            <Link href={`/work/${related.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[32px] bg-white p-2 ring-1 ring-line">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[26px] bg-[#e2e2df]">
                <Image
                  src={related.image}
                  alt={related.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={`mono ${related.imagePlaceholder ? "object-contain p-8" : "object-cover"} group-hover:scale-105`}
                />
              </div>
              <div className="flex flex-1 items-end justify-between gap-6 p-6 sm:p-8">
                <div>
                  <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Related case study</p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-[1.6rem] font-semibold tracking-[-0.03em]">{related.name}</p>
                  <p className="mt-1 text-[15px] text-ink-2/80">{related.summary}</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                  <Arrow className="size-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        )}
      </section>

      <section className="container-x pb-28">
        <Link
          href={`/services/${next.slug}`}
          className="group relative flex items-center justify-between gap-6 overflow-hidden rounded-[32px] bg-white p-8 ring-1 ring-line sm:p-12"
        >
          <div className="relative z-10">
            <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Next service</p>
            <p className="display mt-3 text-[clamp(2rem,5vw,4.5rem)]">{next.title}</p>
          </div>
          <span className="relative z-10 grid size-16 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45 group-hover:bg-accent">
            <Arrow className="size-6" />
          </span>
          <div className="absolute inset-y-0 right-0 w-1/3 opacity-0 transition-opacity duration-700 group-hover:opacity-100 max-md:hidden">
            <Image src={next.image} alt="" fill sizes="33vw" className="object-cover [mask-image:linear-gradient(to_right,transparent,black)]" />
          </div>
        </Link>
      </section>

      <ClosingCta cta={s.cta} />
    </>
  );
}
