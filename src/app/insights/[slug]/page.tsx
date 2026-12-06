import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ClosingCta from "@/components/ClosingCta";
import { Eyebrow } from "@/components/ui";
import { getPublished, listPublished } from "@/lib/blog/articles";

// Read the database on every visit, so new and edited articles show up instantly.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await getPublished((await params).slug);
  if (!a) return { title: "Insights" };
  return {
    title: a.title,
    description: a.excerpt || undefined,
    openGraph: a.cover ? { images: [a.cover] } : undefined,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getPublished((await params).slug);
  if (!a) notFound();
  const more = (await listPublished()).filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <article className="pb-20 pt-36 sm:pt-44">
        <header className="container-x max-w-4xl">
          <Link href="/insights" className="text-[14px] text-mute hover:text-ink">
            ← All insights
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {a.category && <Eyebrow>{a.category}</Eyebrow>}
            {a.published_at && (
              <span className="text-[14px] text-mute">{new Date(a.published_at).toLocaleDateString("en-US", { dateStyle: "long" })}</span>
            )}
            {a.author && <span className="text-[14px] text-mute">· {a.author}</span>}
          </div>
          <h1 className="display mt-6 text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02]">{a.title}</h1>
          {a.excerpt && <p className="mt-6 text-[clamp(1.15rem,1.6vw,1.4rem)] leading-relaxed text-ink-2">{a.excerpt}</p>}
        </header>

        {a.cover && (
          <div className="container-x mt-12">
            <div className="relative aspect-[16/8] overflow-hidden rounded-[32px] bg-chip">
              <Image src={a.cover} alt="" fill priority sizes="100vw" className="object-cover" />
            </div>
          </div>
        )}

        <div className="container-x mt-14 max-w-3xl">
          <div className="prose-kemet" dangerouslySetInnerHTML={{ __html: a.content }} />
          {a.tags.length > 0 && (
            <div className="mt-14 flex flex-wrap gap-2 border-t border-line pt-8">
              {a.tags.map((t) => (
                <span key={t} className="rounded-full bg-chip px-4 py-2 text-[13px] text-ink-2">
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {more.length > 0 && (
        <section className="container-x pb-28">
          <p className="eyebrow mb-8">More insights</p>
          <div className="grid gap-4 md:grid-cols-3">
            {more.map((m) => (
              <Link key={m.id} href={`/insights/${m.slug}`} className="group rounded-[24px] bg-white p-6 ring-1 ring-line hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
                <p className="text-[12px] text-mute">{m.category}</p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] group-hover:underline">
                  {m.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ClosingCta />
    </>
  );
}
