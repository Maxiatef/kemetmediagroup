"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { contact, services } from "@/lib/data";
import { Arrow } from "./ui";

// Monthly marketing budget ranges (optional field). Adjust the ranges if needed.
const budgets = ["Under $2k", "$2k to $5k", "$5k to $15k", "$15k to $50k", "$50k +"];
const countries = ["U.S.", "UAE", "Saudi Arabia", "Egypt", "Other"];

/**
 * PLACEHOLDER: no backend yet. Submitting shows the success message and opens the visitor's email app with the message filled in.
 * Swap handleSubmit for an API route / form service when ready.
 */
export default function ContactForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>("");
  const [sent, setSent] = useState(false);

  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Full name: ${f.get("name")}`,
      `Company: ${f.get("company") || "-"}`,
      `Email: ${f.get("email")}`,
      `Phone: ${f.get("phone") || "-"}`,
      `Country: ${f.get("country") || "-"}`,
      `Service of interest: ${picked.join(", ") || "-"}`,
      `Monthly marketing budget: ${budget || "-"}`,
      "",
      String(f.get("message") || ""),
    ].join("\n");
    setSent(true);
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("New project inquiry")}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "w-full border-0 border-b border-line bg-transparent py-4 text-[17px] outline-none transition-colors placeholder:text-mute focus:border-ink";

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div>
        <p className="mb-4 text-[15px] font-medium">Service of interest</p>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => {
            const on = picked.includes(s.title);
            return (
              <button
                type="button"
                key={s.slug}
                onClick={() => toggle(s.title)}
                aria-pressed={on}
                className={`rounded-full px-4 py-2.5 text-[14px] transition-all duration-300 ${
                  on ? "bg-ink text-white" : "bg-chip text-ink-2 hover:bg-[#e2e2df]"
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 sm:gap-8">
        <input name="name" required placeholder="Full name *" className={field} />
        <input name="company" placeholder="Company" className={field} />
        <input name="email" type="email" required placeholder="Email *" className={field} />
        <input name="phone" type="tel" placeholder="Phone" className={field} />
        <select name="country" defaultValue="" className={`${field} sm:col-span-2 invalid:text-mute`} required={false}>
          <option value="" disabled>
            Country
          </option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <textarea name="message" rows={4} placeholder="Message" className={`${field} resize-none sm:col-span-2`} />
      </div>

      <div>
        <p className="mb-4 text-[15px] font-medium">
          Monthly marketing budget <span className="font-normal text-mute">(optional)</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <button
              type="button"
              key={b}
              onClick={() => setBudget(b === budget ? "" : b)}
              aria-pressed={budget === b}
              className={`rounded-full px-4 py-2.5 text-[14px] transition-all duration-300 ${
                budget === b ? "bg-ink text-white" : "bg-chip text-ink-2 hover:bg-[#e2e2df]"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="group inline-flex h-14 items-center rounded-full bg-ink p-1 text-white transition-transform active:scale-[0.98]"
      >
        <span className="pl-6 pr-4 text-[16px] font-medium">Send message</span>
        <span className="grid size-12 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
          <Arrow className="size-5" />
        </span>
      </button>

      <AnimatePresence>
        {sent && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-ink px-5 py-4 text-[15px] text-white"
            role="status"
          >
            Thanks, we&apos;ve got it. A Kemet strategist will be in touch within one business day.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
