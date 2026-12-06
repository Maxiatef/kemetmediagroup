import { Reveal, WordReveal } from "./motion";
import { PillButton } from "./ui";
import { cta as ctas } from "@/lib/data";

/** "Ready to see what your marketing could do?" block used at the end of pages. */
export default function ClosingCta({
  title = "Ready to see what your marketing could do?",
  text = "Book a free 30-minute strategy call. We'll review your current marketing and show you where the quickest gains are.",
  cta = ctas.primary,
}: {
  title?: string;
  text?: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section className="container-x pb-28 sm:pb-36">
      <div className="relative overflow-hidden rounded-[32px] bg-white px-6 py-16 text-center ring-1 ring-line grid-bg sm:px-12 sm:py-24">
        <WordReveal text={title} className="h2 mx-auto max-w-[16ch]" />
        <Reveal delay={0.15} className="mx-auto mt-6 max-w-xl text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-ink-2">
          {text}
        </Reveal>
        <Reveal delay={0.25} className="mt-10 flex justify-center">
          <PillButton href={cta.href}>{cta.label}</PillButton>
        </Reveal>
      </div>
    </section>
  );
}
