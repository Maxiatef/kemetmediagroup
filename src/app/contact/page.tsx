import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Locations from "@/components/Locations";
import { Reveal, WordReveal } from "@/components/motion";
import Faq from "@/components/Faq";
import { Ph } from "@/components/Placeholder";
import { contact, cta, socials } from "@/lib/data";
import { PillButton, SocialIcon } from "@/components/ui";

export const metadata: Metadata = { title: "Contact", description: "Tell us where you want to be. We'll reply within one business day." };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Talk About Your Growth"
        lead="Tell us where you want to be. We'll reply within one business day."
      />

      <section id="book" className="container-x -mt-6 flex scroll-mt-28 flex-wrap items-center gap-3 pb-12">
        <PillButton href={contact.calendarUrl}>{cta.primary.label}</PillButton>
        <PillButton href={contact.whatsappUrl} variant="light">
          Message Us on WhatsApp
        </PillButton>
        <Ph className="text-[13px]">Add the calendar link and WhatsApp number</Ph>
      </section>

      <section className="container-x grid gap-4 pb-28 lg:grid-cols-[1fr_1.5fr]">
        <Reveal className="flex flex-col justify-between gap-12 rounded-[32px] bg-white p-8 ring-1 ring-line sm:p-10">
          <div className="space-y-8">
            <div>
              <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Email</p>
              <a href={`mailto:${contact.email}`} className="mt-2 block break-all font-[family-name:var(--font-display)] text-[clamp(1.05rem,1.5vw,1.3rem)] font-semibold tracking-[-0.02em] hover:text-accent">
                {contact.email}
              </a>
            </div>
            <div>
              <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Phone</p>
              <a href={contact.phoneHref} className="mt-2 block font-[family-name:var(--font-display)] text-[clamp(1.05rem,1.5vw,1.3rem)] font-semibold tracking-[-0.02em] hover:text-accent">
                {contact.phone}
              </a>
            </div>
            <div>
              <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Offices</p>
              <Locations columns={1} />
            </div>
          </div>
          <div>
            <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.12em] text-mute">Follow</p>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href === "#" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-chip px-4 py-2 text-[14px] transition-colors hover:bg-ink hover:text-white"
                >
                  <SocialIcon name={s.label} className="size-4" />
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-[32px] bg-white p-8 ring-1 ring-line sm:p-10">
          <ContactForm />
        </Reveal>
      </section>

      <section className="container-x pb-28 sm:pb-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-4">FAQ</p>
            <WordReveal text="Everything you need to know." className="h2-sub max-w-[24ch]" />
          </div>
          <Faq />
        </div>
      </section>
    </>
  );
}
