import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Locations from "@/components/Locations";
import ClosingCta from "@/components/ClosingCta";
import { Ph } from "@/components/Placeholder";
import Marquee from "@/components/Marquee";
import { CountUp, Reveal, WordReveal } from "@/components/motion";
import { PillButton } from "@/components/ui";
import { contact, cta, stats, team, values } from "@/lib/data";

export const metadata: Metadata = { title: "About", description: "Kemet Marketing Solutions is an AI-powered, full-service marketing agency founded in Clovis, California." };


export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Kemet"
        title="Marketing Intelligence, Human Judgment"
        lead={
          <>
            Kemet Marketing Solutions was founded in Clovis, California in <Ph>[May 2020]</Ph> to help businesses grow through
            smarter, data-driven marketing. Today we are an AI-powered, full-service agency serving clients across the United
            States, the UAE, Saudi Arabia and Egypt.
          </>
        }
      />

      <section className="container-x grid gap-3 py-16 sm:py-24 md:grid-cols-2">
        <Reveal className="flex min-h-[300px] flex-col justify-between rounded-[32px] bg-ink p-8 text-white sm:p-12">
          <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-white/50">Mission</p>
          <p className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
            Give every business access to intelligent marketing that improves performance, cuts waste and opens new growth.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex min-h-[300px] flex-col justify-between rounded-[32px] bg-white p-8 ring-1 ring-line sm:p-12">
          <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Vision</p>
          <p className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
            To be the most trusted AI-powered marketing partner for growing businesses in the United States and the Middle East.
          </p>
        </Reveal>
      </section>

      <Marquee items={["Results over promises", "Transparency", "People + AI"]} />

      <section className="container-x py-28 sm:py-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow mb-4">What we value</p>
            <WordReveal text="How we work with every client" className="h2-sub max-w-[24ch]" />
          </div>
          <div className="border-t border-line">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="grid gap-2 border-b border-line py-8 sm:grid-cols-[1fr_1.2fr] sm:gap-8">
                <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold tracking-[-0.035em]">{v.title}</h3>
                <p className="text-[16px] leading-relaxed text-ink-2/75 sm:pt-2">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-20 grid gap-10 sm:grid-cols-3">
          <Reveal>
            <p className="display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight">Certified</p>
            <p className="mt-2 text-[15px] text-mute">{contact.certification}</p>
          </Reveal>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <CountUp to={s.value} suffix={s.suffix} className="display text-[clamp(3rem,6vw,5.5rem)]" />
              <p className="mt-2 text-[15px] text-mute">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-28 sm:pb-36">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-4">Our team</p>
            <WordReveal text="The minds behind the strategy" className="h2-sub max-w-[24ch]" />
            <p className="mt-4 text-[15px] text-mute"><Ph>Add one line about each person</Ph></p>
          </div>
          <Reveal>
            <PillButton href={cta.primary.href} variant="light">
              {cta.primary.label}
            </PillButton>
          </Reveal>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.06} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#0e0e0e]">
                {m.image ? (
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="display text-[4rem] text-ink/15">
                      {m.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                )}
              </div>
              <h3 className="mt-4 px-1 font-[family-name:var(--font-display)] text-[1.2rem] font-semibold tracking-[-0.02em]">{m.name}</h3>
              <p className="px-1 text-[14px] text-mute">{m.role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-28">
        <Reveal className="grid gap-10 rounded-[32px] bg-white p-8 ring-1 ring-line sm:p-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">Where we are</p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
              {contact.company} is a {contact.certification}.
            </p>
          </div>
          <Locations columns={2} />
        </Reveal>
      </section>

      <ClosingCta />
    </>
  );
}
