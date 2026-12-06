/**
 * Highlights content that still needs real details before launch.
 * Search the code for "<Ph" or see PLACEHOLDERS.md to find every one.
 */
export function Ph({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <mark
      title="Placeholder: edit before launch"
      className={`rounded-md bg-[#fff1a8] px-1.5 py-0.5 text-[#5c4a00] outline-1 outline-dashed outline-[#d4b400] [box-decoration-break:clone] ${className}`}
    >
      {children}
    </mark>
  );
}

/** A block-level placeholder box, e.g. for a missing image, logo row or testimonial. */
export function PhBlock({
  label,
  children,
  className = "",
}: {
  label: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative grid place-items-center rounded-[24px] border-2 border-dashed border-[#d4b400] bg-[#fff8cf] p-6 text-center text-[#5c4a00] ${className}`}
    >
      <span className="absolute left-4 top-4 rounded-full bg-[#ffe766] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em]">
        To edit
      </span>
      <div>
        <p className="text-[15px] font-semibold">{label}</p>
        {children && <div className="mt-1.5 text-[14px] opacity-80">{children}</div>}
      </div>
    </div>
  );
}

/** Small badge that sits on top of an image that should be replaced. */
export function PhBadge({ label = "Replace image" }: { label?: string }) {
  return (
    <span className="absolute right-4 top-4 z-10 rounded-full border border-dashed border-[#d4b400] bg-[#fff1a8] px-3 py-1 text-[12px] font-semibold text-[#5c4a00]">
      To edit: {label}
    </span>
  );
}

/** Renders text, highlighting any [bracketed] parts as placeholders. */
export function WithPh({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) => (p.startsWith("[") && p.endsWith("]") ? <Ph key={i}>{p}</Ph> : <span key={i}>{p}</span>))}
    </>
  );
}
