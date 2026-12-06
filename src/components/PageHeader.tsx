import { WordReveal, Reveal } from "./motion";
import { Eyebrow } from "./ui";

export default function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x relative">
        <Reveal y={16}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <WordReveal
          as="h1"
          immediate
          delay={0.1}
          text={title}
          className="display mt-6 max-w-[16ch] text-[clamp(2.4rem,6.2vw,6rem)]"
        />
        {lead && (
          <Reveal delay={0.4} className="mt-8 max-w-3xl text-[clamp(1.3rem,2vw,1.875rem)] leading-[1.4] tracking-[-0.01em] text-ink-2">
            {lead}
          </Reveal>
        )}
      </div>
    </section>
  );
}
