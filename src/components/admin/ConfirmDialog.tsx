"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

/** A simple "Are you sure?" popup. */
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  busy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: React.ReactNode;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !busy && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, busy, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] grid place-items-center bg-black/40 p-4 backdrop-blur-sm"
          onMouseDown={() => !busy && onCancel()}
        >
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onMouseDown={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-[0_40px_100px_rgba(0,0,0,0.25)] sm:p-7"
          >
            <div className="grid size-12 place-items-center rounded-full bg-[#fde8e8] text-[#b91c1c]">
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden>
                <path
                  d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 id="confirm-title" className="mt-5 font-[family-name:var(--font-display)] text-[1.4rem] font-semibold tracking-[-0.02em]">
              {title}
            </h2>
            <div className="mt-2 text-[15px] leading-relaxed text-ink-2">{message}</div>
            <div className="mt-7 flex justify-end gap-2">
              <button
                ref={cancelRef}
                type="button"
                onClick={onCancel}
                disabled={busy}
                className="rounded-full px-5 py-2.5 text-[14px] ring-1 ring-line hover:bg-chip disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={busy}
                className="rounded-full bg-[#b91c1c] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#991b1b] disabled:opacity-60"
              >
                {busy ? "Deleting…" : confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
