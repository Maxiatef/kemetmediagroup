"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (res.ok) router.replace("/admin");
    else setError("Wrong password. Try again.");
  }

  return (
    <div className="grid min-h-screen place-items-center px-4 grid-bg">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-[28px] bg-white p-8 shadow-[0_30px_80px_rgba(0,0,0,0.08)] ring-1 ring-line"
      >
        <Image src="/img/logo-dark.png" alt="Kemet" width={800} height={118} className="h-5 w-auto" />
        <h1 className="mt-8 font-[family-name:var(--font-display)] text-[1.75rem] font-semibold tracking-[-0.03em]">
          Admin sign in
        </h1>
        <p className="mt-1 text-[14px] text-mute">Write and publish Insights articles.</p>
        <input
          type="password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="mt-6 w-full rounded-xl bg-paper px-4 py-3 text-[15px] outline-none ring-1 ring-line focus:ring-ink"
        />
        {error && <p className="mt-3 text-[13px] text-[#b91c1c]">{error}</p>}
        <button
          disabled={busy || !password}
          className="mt-5 w-full rounded-full bg-ink py-3 text-[15px] font-medium text-white disabled:opacity-50"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
