"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import RichEditor, { uploadImage } from "./RichEditor";

type Form = {
  title: string;
  slug: string;
  excerpt: string;
  cover: string;
  category: string;
  tags: string[];
  author: string;
  content: string;
  status: "draft" | "published";
};

const empty: Form = {
  title: "",
  slug: "",
  excerpt: "",
  cover: "",
  category: "",
  tags: [],
  author: "",
  content: "",
  status: "draft",
};

const categories = ["AI", "Advertising", "Growth", "SEO", "Branding", "Case notes"];

export default function ArticleEditor({ id }: { id?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<Form | null>(id ? null : empty);
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState<"" | "draft" | "published">("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const coverRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/admin/articles/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.article) {
          const a = d.article;
          setForm({
            title: a.title,
            slug: a.slug,
            excerpt: a.excerpt,
            cover: a.cover,
            category: a.category,
            tags: a.tags,
            author: a.author,
            content: a.content,
            status: a.status,
          });
        } else setMsg({ ok: false, text: "Article not found." });
      });
  }, [id]);

  if (!form) return <p className="p-10 text-mute">{msg?.text ?? "Loading…"}</p>;

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => (f ? { ...f, [k]: v } : f));

  function addTag() {
    const t = tagInput.trim().replace(/,$/, "");
    if (t && !form!.tags.includes(t)) set("tags", [...form!.tags, t]);
    setTagInput("");
  }

  async function save(status: "draft" | "published") {
    if (!form!.title.trim()) {
      setMsg({ ok: false, text: "Please add a title first." });
      return;
    }
    setSaving(status);
    setMsg(null);
    try {
      const res = await fetch(id ? `/api/admin/articles/${id}` : "/api/admin/articles", {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form!, status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setMsg({ ok: true, text: status === "published" ? "Published. It is live on the Insights page now." : "Draft saved. It is not visible on the site." });
      set("status", status);
      set("cover", data.article.cover);
      set("slug", data.article.slug);
      if (!id) router.replace(`/admin/${data.article.id}`);
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Save failed" });
    } finally {
      setSaving("");
    }
  }

  const input = "w-full rounded-xl bg-white px-4 py-3 text-[15px] ring-1 ring-line outline-none focus:ring-ink";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link href="/admin" className="text-[14px] text-mute hover:text-ink">
          ← All articles
        </Link>
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[12px] font-medium ${
              form.status === "published" ? "bg-ink text-white" : "bg-chip text-ink-2"
            }`}
          >
            {form.status === "published" ? "Published" : "Draft"}
          </span>
          {form.status === "published" && form.slug && (
            <a href={`/insights/${form.slug}`} target="_blank" className="text-[14px] text-ink-2 underline">
              View on site
            </a>
          )}
          <button
            onClick={() => save("draft")}
            disabled={!!saving}
            className="rounded-full bg-white px-5 py-2.5 text-[14px] font-medium ring-1 ring-line hover:bg-chip disabled:opacity-50"
          >
            {saving === "draft" ? "Saving…" : form.status === "published" ? "Unpublish (save as draft)" : "Save draft"}
          </button>
          <button
            onClick={() => save("published")}
            disabled={!!saving}
            className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white disabled:opacity-50"
          >
            {saving === "published" ? "Publishing…" : form.status === "published" ? "Update" : "Publish"}
          </button>
        </div>
      </div>

      {msg && (
        <p
          role="status"
          className={`mb-6 rounded-xl px-4 py-3 text-[14px] ${msg.ok ? "bg-ink text-white" : "bg-[#fde8e8] text-[#8a1c1c]"}`}
        >
          {msg.text}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <input
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="Article title"
            className="w-full bg-transparent font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.75rem)] font-semibold tracking-[-0.03em] outline-none placeholder:text-ink/25"
          />
          <textarea
            value={form.excerpt}
            onChange={(e) => set("excerpt", e.target.value)}
            placeholder="Short summary (shown on the Insights page and in Google)"
            rows={2}
            className={`${input} resize-none`}
          />
          <RichEditor value={form.content} onChange={(html) => set("content", html)} />
        </div>

        <aside className="space-y-5">
          <div className="rounded-[20px] bg-white p-5 ring-1 ring-line">
            <p className="mb-3 text-[13px] font-semibold">Cover image</p>
            {form.cover ? (
              <div className="relative overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={form.cover} alt="" className="aspect-[16/10] w-full object-cover" />
                <button
                  onClick={() => set("cover", "")}
                  className="absolute right-2 top-2 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium"
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                onClick={() => coverRef.current?.click()}
                className="grid aspect-[16/10] w-full place-items-center rounded-xl border-2 border-dashed border-line text-[14px] text-mute hover:border-ink hover:text-ink"
              >
                Upload cover image
              </button>
            )}
            <input
              ref={coverRef}
              type="file"
              accept="image/*"
              hidden
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  set("cover", await uploadImage(f));
                } catch (err) {
                  alert(err instanceof Error ? err.message : "Upload failed");
                }
              }}
            />
          </div>

          <div className="space-y-4 rounded-[20px] bg-white p-5 ring-1 ring-line">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold">Category</span>
              <input list="categories" value={form.category} onChange={(e) => set("category", e.target.value)} className={input} placeholder="e.g. AI" />
              <datalist id="categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </label>

            <div>
              <span className="mb-1.5 block text-[13px] font-semibold">Tags</span>
              <div className="flex flex-wrap gap-1.5">
                {form.tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full bg-chip px-3 py-1 text-[13px]">
                    {t}
                    <button onClick={() => set("tags", form.tags.filter((x) => x !== t))} aria-label={`Remove ${t}`} className="text-mute hover:text-ink">
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                onBlur={addTag}
                className={`${input} mt-2`}
                placeholder="Type a tag and press Enter"
              />
            </div>

            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold">Author</span>
              <input value={form.author} onChange={(e) => set("author", e.target.value)} className={input} placeholder="e.g. George Wahba" />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold">Web address</span>
              <div className="flex items-center rounded-xl ring-1 ring-line focus-within:ring-ink">
                <span className="pl-4 text-[13px] text-mute">/insights/</span>
                <input
                  value={form.slug}
                  onChange={(e) => set("slug", e.target.value)}
                  className="w-full bg-transparent py-3 pr-4 text-[14px] outline-none"
                  placeholder="made from the title"
                />
              </div>
            </label>
          </div>
        </aside>
      </div>
    </div>
  );
}
