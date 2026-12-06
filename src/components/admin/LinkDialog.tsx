"use client";

import { useEffect, useRef, useState } from "react";
import { projects, services } from "@/lib/data";

/** Pages of this site the admin can link to with one click. */
const sitePages = [
  { group: "Main pages", items: [
    { label: "Home", href: "/" },
    { label: "Book a Free Strategy Call", href: "/contact#book" },
    { label: "Contact", href: "/contact" },
    { label: "About", href: "/about" },
    { label: "Services (all)", href: "/services" },
    { label: "Work (all case studies)", href: "/work" },
    { label: "Insights (all articles)", href: "/insights" },
  ] },
  { group: "Services", items: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
  { group: "Case studies", items: projects.map((p) => ({ label: p.name, href: `/work/${p.slug}` })) },
];

export type LinkResult = { href: string; text: string; newTab: boolean } | { remove: true };

export default function LinkDialog({
  initialHref,
  selectedText,
  onClose,
  onSubmit,
}: {
  initialHref?: string;
  selectedText: string;
  onClose: () => void;
  onSubmit: (r: LinkResult) => void;
}) {
  const isInternal = !initialHref || initialHref.startsWith("/");
  const [tab, setTab] = useState<"page" | "web" | "email">(
    initialHref?.startsWith("mailto:") || initialHref?.startsWith("tel:") ? "email" : isInternal ? "page" : "web"
  );
  const [page, setPage] = useState(initialHref && isInternal ? initialHref : "/contact#book");
  const [url, setUrl] = useState(!isInternal && !initialHref?.startsWith("mailto:") ? initialHref ?? "" : "");
  const [email, setEmail] = useState(initialHref?.replace(/^(mailto:|tel:)/, "") ?? "");
  const [text, setText] = useState(selectedText);
  const [newTab, setNewTab] = useState(!isInternal);
  const [error, setError] = useState("");
  const first = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => setNewTab(tab === "web"), [tab]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    let href = "";
    if (tab === "page") href = page;
    if (tab === "web") {
      let u = url.trim();
      if (!u) return setError("Paste or type a web address.");
      if (!/^https?:\/\//i.test(u)) u = `https://${u}`;
      try {
        new URL(u);
      } catch {
        return setError("That doesn't look like a web address. Example: https://www.google.com");
      }
      href = u;
    }
    if (tab === "email") {
      const v = email.trim();
      if (!v) return setError("Type an email address or phone number.");
      href = v.includes("@") ? `mailto:${v}` : `tel:${v.replace(/[^\d+]/g, "")}`;
    }
    if (!selectedText && !text.trim()) return setError("Type the words people will click.");
    onSubmit({ href, text: text.trim(), newTab });
  }

  const tabBtn = (id: typeof tab, label: string) => (
    <button
      type="button"
      ref={id === "page" ? first : undefined}
      onClick={() => {
        setTab(id);
        setError("");
      }}
      className={`flex-1 rounded-full px-3 py-2 text-[14px] font-medium transition-colors ${
        tab === id ? "bg-ink text-white" : "text-ink-2 hover:bg-chip"
      }`}
    >
      {label}
    </button>
  );

  const input = "w-full rounded-xl bg-paper px-4 py-3 text-[15px] outline-none ring-1 ring-line focus:ring-ink";

  return (
    <div className="fixed inset-0 z-[200] grid place-items-center bg-black/40 p-4 backdrop-blur-sm" onMouseDown={onClose}>
      <form
        onSubmit={submit}
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Add a link"
        className="w-full max-w-lg rounded-[24px] bg-white p-6 shadow-[0_40px_100px_rgba(0,0,0,0.25)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[1.5rem] font-semibold tracking-[-0.02em]">Add a link</h2>
            <p className="mt-1 text-[14px] text-mute">Choose where the link should take the reader.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-full text-[20px] hover:bg-chip">
            ×
          </button>
        </div>

        <div className="mt-5 flex gap-1 rounded-full bg-chip p-1">
          {tabBtn("page", "Page on our site")}
          {tabBtn("web", "Other website")}
          {tabBtn("email", "Email / phone")}
        </div>

        <div className="mt-5 space-y-4">
          {tab === "page" && (
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold">Pick a page</span>
              <select value={page} onChange={(e) => setPage(e.target.value)} className={input}>
                {sitePages.map((g) => (
                  <optgroup key={g.group} label={g.group}>
                    {g.items.map((p) => (
                      <option key={p.href} value={p.href}>
                        {p.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <span className="mt-1.5 block text-[12px] text-mute">Example: pick “Book a Free Strategy Call” to send readers to the booking form.</span>
            </label>
          )}

          {tab === "web" && (
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold">Web address</span>
              <input
                autoFocus
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setError("");
                }}
                placeholder="https://www.example.com/page"
                className={input}
              />
              <span className="mt-1.5 block text-[12px] text-mute">
                Copy the address from your browser bar and paste it here. Examples: <b>https://www.google.com</b> or{" "}
                <b>www.instagram.com/kemetmarketingsolutions</b>
              </span>
            </label>
          )}

          {tab === "email" && (
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold">Email address or phone number</span>
              <input
                autoFocus
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="sales@kemetmediagroup.com"
                className={input}
              />
              <span className="mt-1.5 block text-[12px] text-mute">
                Examples: <b>sales@kemetmediagroup.com</b> opens an email, <b>+1 559 712 8024</b> starts a call.
              </span>
            </label>
          )}

          {!selectedText && (
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold">Words people will click</span>
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Book a free strategy call" className={input} />
              <span className="mt-1.5 block text-[12px] text-mute">Tip: select words in your article first, and they become the link.</span>
            </label>
          )}
          {selectedText && (
            <p className="rounded-xl bg-paper px-4 py-3 text-[14px] text-ink-2">
              Linking the words: <b className="text-ink">“{selectedText.length > 60 ? `${selectedText.slice(0, 60)}…` : selectedText}”</b>
            </p>
          )}

          <label className="flex items-center gap-2 text-[14px] text-ink-2">
            <input type="checkbox" checked={newTab} onChange={(e) => setNewTab(e.target.checked)} className="size-4 accent-[#0e0e0e]" />
            Open in a new tab
          </label>

          {error && <p className="text-[13px] text-[#b91c1c]">{error}</p>}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          {initialHref ? (
            <button
              type="button"
              onClick={() => onSubmit({ remove: true })}
              className="rounded-full px-4 py-2.5 text-[14px] text-[#b91c1c] hover:bg-[#fde8e8]"
            >
              Remove link
            </button>
          ) : (
            <span />
          )}
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-full px-5 py-2.5 text-[14px] ring-1 ring-line hover:bg-chip">
              Cancel
            </button>
            <button type="submit" className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white">
              {initialHref ? "Update link" : "Add link"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
