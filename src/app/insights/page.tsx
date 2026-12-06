import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ClosingCta from "@/components/ClosingCta";
import { Reveal } from "@/components/motion";
import { Arrow } from "@/components/ui";
import { listPublished } from "@/lib/blog/articles";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical guides on AI, advertising and growth, one new article every week.",
};

// Read the database on every visit, so a published article shows up instantly.
export const dynamic = "force-dynamic";

export default async function InsightsPage() {
  const articles = await listPublished();

  return (
    <>
      <PageHeader eyebrow="Insights" title="Insights" lead="Practical guides on AI, advertising and growth, one new article every week." />

      <section className="container-x pb-28">
        {articles.length === 0 ? (
          <div className="grid place-items-center rounded-[28px] bg-white px-6 py-20 text-center ring-1 ring-line">
            <p className="font-[family-name:var(--font-display)] text-[1.5rem] font-semibold tracking-[-0.02em]">First articles coming soon</p>
            <p className="mt-2 text-[15px] text-mute">We publish practical guides on AI, advertising and growth.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.id} delay={(i % 3) * 0.08}>
                <Link
                  href={`/insights/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-2 ring-1 ring-line transition-shadow duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.07)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-chip">
                    {a.cover && (
                      <Image
                        src={a.cover}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-mute">
                      {a.category && <span className="rounded-full bg-chip px-3 py-1 font-medium text-ink-2">{a.category}</span>}
                      {a.published_at && <span>{new Date(a.published_at).toLocaleDateString("en-US", { dateStyle: "medium" })}</span>}
                    </div>
                    <h2 className="mt-4 font-[family-name:var(--font-display)] text-[1.5rem] font-semibold leading-tight tracking-[-0.02em]">
                      {a.title}
                    </h2>
                    {a.excerpt && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-2/80">{a.excerpt}</p>}
                    <span className="mt-auto flex items-center gap-2 pt-6 text-[14px] font-medium">
                      Read article <Arrow className="size-3.5 transition-transform group-hover:rotate-45" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <ClosingCta />
    </>
  );
}
