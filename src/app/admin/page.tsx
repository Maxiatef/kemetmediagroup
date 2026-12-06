"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import AdminHeader from "@/components/admin/AdminHeader";

type Row = {
  id: number;
  slug: string;
  title: string;
  cover: string;
  category: string;
  tags: string[];
  status: "draft" | "published";
  updated_at: string;
};

export default function AdminHome() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    fetch("/api/admin/articles")
      .then((r) => r.json())
      .then((d) => {
        if (d.error) setError(d.error);
        setRows(d.articles || []);
      })
      .catch(() => setError("Could not load articles."));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const [toDelete, setToDelete] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function confirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    const res = await fetch(`/api/admin/articles/${toDelete.id}`, { method: "DELETE" });
    setDeleting(false);
    if (res.ok) {
      setToDelete(null);
      load();
    } else {
      setError((await res.json()).error || "Delete failed");
      setToDelete(null);
    }
  }



  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <AdminHeader
        action={
          <Link href="/admin/new" className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white">
            + New article
          </Link>
        }
      />

      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <h1 className="font-[family-name:var(--font-display)] text-[2.25rem] font-semibold tracking-[-0.03em]">Articles</h1>
        <p className="text-[13px] text-mute">Saved in data/blog.db on the server</p>
      </div>

      {error && <p className="mb-4 rounded-xl bg-[#fde8e8] px-4 py-3 text-[14px] text-[#8a1c1c]">{error}</p>}

      {rows === null ? (
        <p className="text-mute">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="grid place-items-center rounded-[28px] bg-white px-6 py-20 text-center ring-1 ring-line">
          <p className="font-[family-name:var(--font-display)] text-[1.5rem] font-semibold">No articles yet</p>
          <p className="mt-1 text-[15px] text-mute">Write your first Insights article.</p>
          <Link href="/admin/new" className="mt-6 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white">
            + New article
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-[28px] bg-white ring-1 ring-line">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center gap-4 p-4 sm:p-5">
              <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-chip sm:block">
                {r.cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.cover} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/admin/${r.id}`} className="block truncate text-[16px] font-semibold hover:underline">
                  {r.title}
                </Link>
                <p className="mt-0.5 truncate text-[13px] text-mute">
                  {[r.category, ...r.tags].filter(Boolean).join(" · ") || "No category"} · Updated{" "}
                  {new Date(r.updated_at).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[12px] font-medium ${
                  r.status === "published" ? "bg-ink text-white" : "bg-chip text-ink-2"
                }`}
              >
                {r.status === "published" ? "Published" : "Draft"}
              </span>
              <Link href={`/admin/${r.id}`} className="rounded-full px-3 py-1.5 text-[13px] ring-1 ring-line hover:bg-chip">
                Edit
              </Link>
              <button onClick={() => setToDelete(r)} className="rounded-full px-3 py-1.5 text-[13px] text-[#b91c1c] hover:bg-[#fde8e8]">
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      <ConfirmDialog
        open={!!toDelete}
        title="Delete this article?"
        message={
          <>
            <b className="text-ink">“{toDelete?.title}”</b> will be removed from the site and the admin. This can&apos;t be undone.
            {toDelete?.status === "published" && (
              <span className="mt-2 block text-[14px] text-mute">Tip: to hide it but keep it, open the article and click Unpublish.</span>
            )}
          </>
        }
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
