"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import AdminHeader from "@/components/admin/AdminHeader";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { uploadImage } from "@/components/admin/RichEditor";

type T = {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  photo: string;
  source: string;
  visible: boolean;
  sort_order: number;
};

type Form = Omit<T, "id"> & { id?: number };

const blank: Form = { quote: "", name: "", role: "", company: "", rating: 5, photo: "", source: "Google review", visible: true, sort_order: 0 };

function Stars({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) =>
        onChange ? (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n === value ? 0 : n)}
            className={`text-[22px] leading-none ${n <= value ? "text-ink" : "text-ink/20"}`}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
          >
            ★
          </button>
        ) : (
          <span key={n} className={`text-[15px] ${n <= value ? "text-ink" : "text-ink/20"}`}>
            ★
          </span>
        )
      )}
    </span>
  );
}

function Initials({ name }: { name: string }) {
  return (
    <span className="grid size-full place-items-center bg-chip text-[14px] font-semibold text-ink-2">
      {name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()}
    </span>
  );
}

export default function TestimonialsAdmin() {
  const [rows, setRows] = useState<T[] | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState<Form | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [toDelete, setToDelete] = useState<T | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState("");
  const photoRef = useRef<HTMLInputElement>(null);

  const load = useCallback(() => {
    fetch("/api/admin/testimonials")
      .then((r) => r.json())
      .then((d) => setRows(d.testimonials || []))
      .catch(() => setError("Could not load testimonials."));
  }, []);
  useEffect(() => load(), [load]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!form) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !saving && setForm(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [form, saving]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => (f ? { ...f, [k]: v } : f));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    if (!form.quote.trim() || !form.name.trim()) return setFormError("Please add the quote and the person's name.");
    setSaving(true);
    setFormError("");
    const res = await fetch(form.id ? `/api/admin/testimonials/${form.id}` : "/api/admin/testimonials", {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) return setFormError(data.error || "Save failed");
    setToast(form.id ? "Testimonial updated." : "Testimonial added.");
    setForm(null);
    load();
  }

  async function quickToggle(t: T) {
    await fetch(`/api/admin/testimonials/${t.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...t, visible: !t.visible }),
    });
    setToast(t.visible ? "Hidden from the website." : "Shown on the website.");
    load();
  }

  async function confirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    const res = await fetch(`/api/admin/testimonials/${toDelete.id}`, { method: "DELETE" });
    setDeleting(false);
    setToDelete(null);
    if (res.ok) {
      setToast("Testimonial deleted.");
      load();
    } else setError("Delete failed.");
  }

  const input = "w-full rounded-xl bg-paper px-4 py-3 text-[15px] outline-none ring-1 ring-line focus:ring-ink";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <AdminHeader
        action={
          <button onClick={() => setForm({ ...blank })} className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white">
            + New testimonial
          </button>
        }
      />

      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <h1 className="font-[family-name:var(--font-display)] text-[2.25rem] font-semibold tracking-[-0.03em]">Testimonials</h1>
        <p className="text-[13px] text-mute">Visible ones appear on the home page, in this order.</p>
      </div>

      {error && <p className="mb-4 rounded-xl bg-[#fde8e8] px-4 py-3 text-[14px] text-[#8a1c1c]">{error}</p>}

      {rows === null ? (
        <p className="text-mute">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="grid place-items-center rounded-[28px] bg-white px-6 py-20 text-center ring-1 ring-line">
          <p className="font-[family-name:var(--font-display)] text-[1.5rem] font-semibold">No testimonials yet</p>
          <p className="mt-1 max-w-sm text-[15px] text-mute">Add a short quote from a real client, for example a verified Google review.</p>
          <button onClick={() => setForm({ ...blank })} className="mt-6 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white">
            + New testimonial
          </button>
        </div>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {rows.map((t) => (
            <li key={t.id} className={`flex flex-col rounded-[24px] bg-white p-6 ring-1 ring-line ${t.visible ? "" : "opacity-60"}`}>
              <div className="flex items-center justify-between gap-3">
                <Stars value={t.rating} />
                <span className={`rounded-full px-3 py-1 text-[12px] font-medium ${t.visible ? "bg-ink text-white" : "bg-chip text-ink-2"}`}>
                  {t.visible ? "Visible" : "Hidden"}
                </span>
              </div>
              <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-ink">“{t.quote}”</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="size-10 shrink-0 overflow-hidden rounded-full">
                  {t.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.photo} alt="" className="size-full object-cover" />
                  ) : (
                    <Initials name={t.name} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold">{t.name}</p>
                  <p className="truncate text-[13px] text-mute">{[t.role, t.company].filter(Boolean).join(", ") || "No role or company"}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                <button onClick={() => setForm({ ...t })} className="rounded-full px-3 py-1.5 text-[13px] ring-1 ring-line hover:bg-chip">
                  Edit
                </button>
                <button onClick={() => quickToggle(t)} className="rounded-full px-3 py-1.5 text-[13px] ring-1 ring-line hover:bg-chip">
                  {t.visible ? "Hide" : "Show"}
                </button>
                <button onClick={() => setToDelete(t)} className="ml-auto rounded-full px-3 py-1.5 text-[13px] text-[#b91c1c] hover:bg-[#fde8e8]">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Add / edit popup */}
      <AnimatePresence>
        {form && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] grid place-items-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm"
            onMouseDown={() => !saving && setForm(null)}
            data-lenis-prevent
          >
            <motion.form
              onSubmit={save}
              onMouseDown={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={form.id ? "Edit testimonial" : "New testimonial"}
              className="my-8 w-full max-w-xl rounded-[24px] bg-white p-6 shadow-[0_40px_100px_rgba(0,0,0,0.25)] sm:p-7"
            >
              <div className="flex items-start justify-between">
                <h2 className="font-[family-name:var(--font-display)] text-[1.5rem] font-semibold tracking-[-0.02em]">
                  {form.id ? "Edit testimonial" : "New testimonial"}
                </h2>
                <button type="button" onClick={() => setForm(null)} aria-label="Close" className="grid size-9 place-items-center rounded-full text-[20px] hover:bg-chip">
                  ×
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold">Quote *</span>
                  <textarea
                    autoFocus
                    rows={4}
                    value={form.quote}
                    onChange={(e) => set("quote", e.target.value)}
                    placeholder="What the client said, word for word"
                    className={`${input} resize-none`}
                  />
                </label>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => photoRef.current?.click()}
                    className="relative size-16 shrink-0 overflow-hidden rounded-full ring-1 ring-line hover:ring-ink"
                    title="Upload photo"
                  >
                    {form.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={form.photo} alt="" className="size-full object-cover" />
                    ) : (
                      <span className="grid size-full place-items-center bg-paper text-[11px] text-mute">Photo</span>
                    )}
                  </button>
                  <div className="text-[13px] text-mute">
                    Optional photo or company logo.
                    {form.photo && (
                      <button type="button" onClick={() => set("photo", "")} className="ml-2 text-ink underline">
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    ref={photoRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      try {
                        set("photo", await uploadImage(f));
                      } catch (err) {
                        setFormError(err instanceof Error ? err.message : "Upload failed");
                      }
                    }}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-semibold">Name *</span>
                    <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Dr. Sarah Ahmed" className={input} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-semibold">Role</span>
                    <input value={form.role} onChange={(e) => set("role", e.target.value)} placeholder="e.g. Owner" className={input} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-semibold">Company</span>
                    <input value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="e.g. True Care Clinic" className={input} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-semibold">Source</span>
                    <input value={form.source} onChange={(e) => set("source", e.target.value)} placeholder="e.g. Google review" className={input} />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="mb-1 block text-[13px] font-semibold">Rating</span>
                    <Stars value={form.rating} onChange={(n) => set("rating", n)} />
                  </div>
                  <label className="block w-28">
                    <span className="mb-1.5 block text-[13px] font-semibold">Order</span>
                    <input type="number" value={form.sort_order} onChange={(e) => set("sort_order", Number(e.target.value))} className={input} />
                  </label>
                  <label className="flex items-center gap-2 text-[14px]">
                    <input type="checkbox" checked={form.visible} onChange={(e) => set("visible", e.target.checked)} className="size-4 accent-[#0e0e0e]" />
                    Show on website
                  </label>
                </div>
                <p className="text-[12px] text-mute">Order: lower numbers show first (0, 1, 2…).</p>

                {formError && <p className="text-[13px] text-[#b91c1c]">{formError}</p>}
              </div>

              <div className="mt-6 flex justify-end gap-2">
                <button type="button" onClick={() => setForm(null)} className="rounded-full px-5 py-2.5 text-[14px] ring-1 ring-line hover:bg-chip">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white disabled:opacity-50">
                  {saving ? "Saving…" : form.id ? "Save changes" : "Add testimonial"}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={!!toDelete}
        title="Delete this testimonial?"
        message={
          <>
            The quote from <b className="text-ink">{toDelete?.name}</b> will be removed from the site and the admin. This can&apos;t be undone.
            <span className="mt-2 block text-[14px] text-mute">Tip: to keep it but remove it from the site, click Hide instead.</span>
          </>
        }
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />

      <AnimatePresence>
        {toast && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            className="fixed bottom-6 left-1/2 z-[250] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-[14px] text-white shadow-lg"
          >
            {toast}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
