import Hero from "@/components/home/Hero";
import StackingProjects from "@/components/StackingProjects";
import ServiceList from "@/components/ServiceList";
import ProcessCards from "@/components/ProcessCards";
import ZoomReel from "@/components/ZoomReel";
import BigTitle from "@/components/BigTitle";
import Bento from "@/components/home/Bento";
import ClosingCta from "@/components/ClosingCta";
import Testimonials from "@/components/Testimonials";
import { listVisibleTestimonials } from "@/lib/blog/testimonials";
import { PhBlock } from "@/components/Placeholder";
import { Reveal, WordReveal } from "@/components/motion";
import { PillButton } from "@/components/ui";
import { gallery, process, projects, reasons } from "@/lib/data";

const reel = gallery.flatMap((g) => (g.image && g.type === "Website" ? [{ src: g.image, name: g.name }] : []));

// Testimonials come from the database, so read it on every visit.
export const dynamic = "force-dynamic";

export default async function Home() {
  const testimonials = (await listVisibleTestimonials()).map(({ id, quote, name, role, company, rating, photo, source }) => ({
    id,
    quote,
    name,
    role,
    company,
    rating,
    photo,
    source,
  }));

  return (
    <>
      <Hero />

      {/* Proof bar */}
      <section className="container-x pb-10 pt-24 sm:pt-32">
        <p className="eyebrow max-w-[22ch]">Trusted by brands across the United States, the UAE, Saudi Arabia and Egypt.</p>
        <div className="mt-12 sm:mt-14">
          <Bento />
        </div>
        <Reveal className="mt-3">
          <PhBlock label="Client logos (one row, greyscale)" className="min-h-[120px]">
            Add 5 to 8 client logos as SVG or PNG.
          </PhBlock>
        </Reveal>
      </section>

      {/* Services */}
      <section className="container-x py-28 sm:py-36">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-4">Services</p>
            <WordReveal text="Everything you need to grow, under one roof" className="h2-sub max-w-[24ch]" />
          </div>
          <Reveal>
            <PillButton href="/services" variant="light">
              Explore all services
            </PillButton>
          </Reveal>
        </div>
        <ServiceList />
      </section>

      {/* How we work */}
      <ProcessCards steps={process} title="How we work" />

      {/* Selected results: stacking cards */}
      <BigTitle word="Our Work" />
      <section className="pb-10">
        <div className="container-x flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-4">Selected results</p>
            <WordReveal text="Results our clients can measure" className="h2-sub max-w-[24ch]" />
          </div>
          <Reveal>
            <PillButton href="/work" variant="light">
              See all case studies
            </PillButton>
          </Reveal>
        </div>
        <div className="container-x">
          <StackingProjects items={projects.slice(0, 3)} />
        </div>
      </section>

      <ZoomReel images={reel} title="SELECTED" caption="Websites, campaigns and brands built for measurable growth." />

      {/* Why Kemet */}
      <section className="container-x py-28 sm:py-36">
        <div className="mb-14 max-w-3xl">
          <p className="eyebrow mb-4">Why Kemet</p>
          <WordReveal text="Why growing businesses choose Kemet" className="h2-sub max-w-[24ch]" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 0.07}
              className="group flex min-h-[260px] flex-col justify-between rounded-[28px] bg-white p-7 ring-1 ring-line transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_rgba(0,0,0,0.07)]"
            >
              <span className="text-[14px] text-mute">0{i + 1}</span>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-[1.45rem] font-semibold leading-tight tracking-[-0.03em]">
                  {r.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2/70">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials (managed in /admin/testimonials) */}
      <section className="container-x pb-28 sm:pb-36">
        <div className="mb-12">
          <p className="eyebrow mb-4">Testimonials</p>
          <WordReveal text="What our clients say" className="h2-sub max-w-[24ch]" />
        </div>
        <Reveal>
          {testimonials.length > 0 ? (
            <Testimonials items={testimonials} />
          ) : (
            <div className="grid place-items-center rounded-[28px] bg-white px-6 py-20 text-center ring-1 ring-line">
              <p className="font-[family-name:var(--font-display)] text-[1.5rem] font-semibold tracking-[-0.02em]">Client stories coming soon</p>
              <p className="mt-2 text-[15px] text-mute">Hear from the businesses we help grow across the U.S. and the Middle East.</p>
            </div>
          )}
        </Reveal>
      </section>

      <ClosingCta />
    </>
  );
}
