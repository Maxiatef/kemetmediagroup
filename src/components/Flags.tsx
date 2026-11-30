/** Small inline SVG flags (emoji flags don't render on Windows). */
function Usa() {
  return (
    <svg viewBox="0 0 30 20" className="h-full w-full">
      {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13 + 0.05} fill={i % 2 ? "#fff" : "#B22234"} />
      ))}
      <rect width="12" height={(20 / 13) * 7} fill="#3C3B6E" />
      {Array.from({ length: 4 }).map((_, r) =>
        Array.from({ length: 5 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={1.4 + c * 2.3} cy={1.4 + r * 2.4} r="0.45" fill="#fff" />
        ))
      )}
    </svg>
  );
}

function Ksa() {
  return (
    <svg viewBox="0 0 30 20" className="h-full w-full">
      <rect width="30" height="20" fill="#006C35" />
      <path d="M8 7.2c1.2.8 2.4-.6 3.6.2s2.4-.6 3.6.2 2.4-.6 3.6.2 2.4-.6 3.2 0" stroke="#fff" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d="M8.5 12.6h12.5" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M21 12.6l1.6-.9v1.8z" fill="#fff" />
    </svg>
  );
}

function Uae() {
  return (
    <svg viewBox="0 0 30 20" className="h-full w-full">
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#00732F" />
      <rect y="13.33" width="30" height="6.67" fill="#000" />
      <rect width="8" height="20" fill="#FF0000" />
    </svg>
  );
}

function Egypt() {
  return (
    <svg viewBox="0 0 30 20" className="h-full w-full">
      <rect width="30" height="6.67" fill="#CE1126" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <rect y="13.33" width="30" height="6.67" fill="#000" />
      <path d="M15 7.6l1.3 1.1-.4 2.4H14.1l-.4-2.4z" fill="#C09300" />
    </svg>
  );
}

export const offices = [
  { code: "USA", name: "United States", Flag: Usa },
  { code: "KSA", name: "Saudi Arabia", Flag: Ksa },
  { code: "UAE", name: "United Arab Emirates", Flag: Uae },
  { code: "EG", name: "Egypt", Flag: Egypt },
];

export default function OfficeFlags({ dark = false }: { dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {offices.map(({ code, name, Flag }) => (
        <li
          key={code}
          title={name}
          className={`inline-flex items-center gap-2 rounded-full py-1 pl-1 pr-2.5 text-[12px] font-medium ${
            dark ? "bg-white/10 text-white/85" : "bg-chip text-ink-2"
          }`}
        >
          <span className="block h-[16px] w-[24px] overflow-hidden rounded-[4px] ring-1 ring-black/10">
            <Flag />
          </span>
          {code}
        </li>
      ))}
    </ul>
  );
}
