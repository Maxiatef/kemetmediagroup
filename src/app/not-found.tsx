import Link from "next/link";
import { PillButton } from "@/components/ui";
import { cta } from "@/lib/data";

export const metadata = { title: "Page not found" };

const links = [
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pb-28 pt-40 sm:pt-48">
      <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x relative">
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="display select-none text-[clamp(7rem,26vw,20rem)] leading-none text-ink/[0.08]" aria-hidden>
            404
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl text-center">
          <h1 className="display text-[clamp(2.2rem,5vw,4rem)]">This page can&apos;t be found.</h1>
          <p className="mt-5 text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-ink-2">
            The link may be old, or the page may have moved. Let&apos;s get you back on track.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <PillButton href="/">Back to home</PillButton>
            <PillButton href={cta.primary.href} variant="light">
              {cta.primary.label}
            </PillButton>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full bg-chip px-4 py-2 text-[14px] text-ink-2 transition-colors hover:bg-ink hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
