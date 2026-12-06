"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const tabs = [
  { label: "Articles", href: "/admin" },
  { label: "Testimonials", href: "/admin/testimonials" },
];

export default function AdminHeader({ action }: { action?: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  return (
    <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <Image src="/img/logo-dark.png" alt="Kemet" width={800} height={118} className="h-5 w-auto" />
        <nav className="flex gap-1 rounded-full bg-chip p-1">
          {tabs.map((t) => {
            const active = t.href === "/admin" ? pathname === "/admin" : pathname.startsWith(t.href);
            return (
              <Link
                key={t.href}
                href={t.href}
                className={`rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors ${
                  active ? "bg-white text-ink shadow-sm" : "text-ink-2 hover:text-ink"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <Link href="/" target="_blank" className="rounded-full px-4 py-2 text-[14px] text-ink-2 hover:bg-chip">
          View site
        </Link>
        <button onClick={logout} className="rounded-full px-4 py-2 text-[14px] text-ink-2 hover:bg-chip">
          Sign out
        </button>
        {action}
      </div>
    </header>
  );
}
