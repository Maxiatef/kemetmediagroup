import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ParallaxImage from "@/components/ParallaxImage";
import ScrubText from "@/components/ScrubText";
import ClosingCta from "@/components/ClosingCta";
import { Ph, PhBadge, PhBlock, WithPh } from "@/components/Placeholder";
import { Reveal, WordReveal } from "@/components/motion";
import { Arrow } from "@/components/ui";
import { projects, services } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.name ?? "Case study", description: p?.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const meta = [
    { k: "Client", v: p.client },
    { k: "Industry", v: p.industry },
    { k: "Country", v: p.country },
    { k: "Year", v: p.year },
  ];

  return (
    <>
      <PageHeader eyebrow="Case study" title={p.name} lead={p.summary} />

      <section className="container-x">
        {p.imagePlaceholder ? (
          <div className="relative grid aspect-[16/9] place-items-center overflow-hidden rounded-[36px] bg-white ring-1 ring-line sm:aspect-[16/8]">
            <PhBadge label="project photo" />
            <Image src={p.image} alt={p.name} width={360} height={360} className="mono h-auto w-[min(40%,360px)]" />
          </div>
        ) : (
          <ParallaxImage src={p.image} alt={p.name} />
        )}
        <div className="mt-6 grid gap-px overflow-hidden rounded-[24px] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k} className="bg-white p-6">
              <p className="text-[13px] text-mute">{m.k}</p>
              <p className="mt-2 text-[15px] font-medium">
                <WithPh text={m.v} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The challenge */}
      <section className="container-x py-28 sm:py-36">
        <p className="eyebrow mb-8">The challenge</p>
        {p.challengePlaceholder ? (
          <p className="scrub">
            <Ph>{p.challenge}</Ph>
          </p>
        ) : (
          <ScrubText className="scrub" text={p.challenge} />
        )}
      </section>

      {/* What we did */}
      <section className="container-x grid gap-12 pb-28 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="eyebrow mb-4">What we did</p>
          <WordReveal text={p.headline} className="h2-sub max-w-[24ch]" />
        </div>
        <ul className="border-t border-line">
          {p.whatWeDid.map((d, k) => (
            <Reveal key={d} delay={k * 0.05} className="flex items-baseline gap-6 border-b border-line py-6">
              <span className="text-[14px] text-mute">0{k + 1}</span>
              <span className="font-[family-name:var(--font-display)] text-[clamp(1.15rem,1.7vw,1.5rem)] font-medium tracking-[-0.02em]">
                <WithPh text={d} />
              </span>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Results */}
      <section className="container-x pb-28">
        <p className="eyebrow mb-10">Results</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {p.results.map((s, k) => (
            <Reveal key={s.label + k} delay={k * 0.07} className="rounded-[28px] bg-white p-7 ring-1 ring-line">
              <p className="display text-[clamp(2.75rem,5vw,4.5rem)]">{s.placeholder ? <Ph>{s.value}</Ph> : s.value}</p>
              <p className="mt-6 text-[15px] font-medium">
                <WithPh text={s.label} />
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services used + related insights */}
      <section className="container-x grid gap-3 pb-28 lg:grid-cols-2">
        <Reveal className="rounded-[32px] bg-white p-8 ring-1 ring-line sm:p-10">
          <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Services used</p>
          <ul className="mt-6 space-y-2">
            {p.servicesUsed.map((slug) => {
              const s = services.find((x) => x.slug === slug);
              if (!s) return null;
              return (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="group flex items-center justify-between rounded-2xl bg-paper px-5 py-4 transition-colors hover:bg-chip">
                    <span className="text-[16px] font-medium">{s.title}</span>
                    <Arrow className="size-4 transition-transform group-hover:rotate-45" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <PhBlock label="Related insights" className="h-full min-h-[240px]">
            Link 1 to 3 blog articles here once Insights has posts.
          </PhBlock>
        </Reveal>
      </section>

      <section className="container-x pb-28">
        <Link href={`/work/${next.slug}`} className="group block overflow-hidden rounded-[32px] bg-white p-2 ring-1 ring-line">
          <div className="flex items-center justify-between gap-6 p-6 sm:p-10">
            <div>
              <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Next project</p>
              <p className="display mt-3 text-[clamp(2.5rem,7vw,6.5rem)]">{next.name}</p>
            </div>
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45 group-hover:bg-accent">
              <Arrow className="size-6" />
            </span>
          </div>
          <div className="relative aspect-[16/6] overflow-hidden rounded-[26px] bg-[#e2e2df]">
            <Image
              src={next.image}
              alt={next.name}
              fill
              sizes="100vw"
              className={`mono ${next.imagePlaceholder ? "object-contain p-8" : "object-cover"} group-hover:scale-105`}
            />
          </div>
        </Link>
      </section>

      <ClosingCta />
    </>
  );
}
