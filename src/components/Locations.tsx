import { locations } from "@/lib/data";
import { offices } from "./Flags";
import { Ph } from "./Placeholder";

const flagFor = (code: string) => offices.find((o) => o.code === code)?.Flag;

/** Office list with flags: United States, UAE, Saudi Arabia, Egypt. */
export default function Locations({ columns = 2 }: { columns?: 1 | 2 | 4 }) {
  const grid = { 1: "", 2: "sm:grid-cols-2", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={`grid gap-x-8 gap-y-7 ${grid}`}>
      {locations.map((l) => {
        const Flag = flagFor(l.code);
        const body = (
          <>
            <p className="flex flex-wrap items-center gap-2.5 text-[15px] font-semibold text-ink">
              {Flag && (
                <span className="block h-[16px] w-[24px] overflow-hidden rounded-[4px] ring-1 ring-black/10">
                  <Flag />
                </span>
              )}
              {l.label}
              {l.note && <span className="rounded-full bg-chip px-2.5 py-0.5 text-[12px] font-medium text-ink-2">{l.note}</span>}
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2/80">
              {l.lines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
              {l.placeholderLines?.map((line, i) => (
                <span key={`p${i}`} className="mt-1 block">
                  <Ph>{line}</Ph>
                </span>
              ))}
            </p>
          </>
        );
        return (
          <li key={l.code}>
            {l.href ? (
              <a href={l.href} target="_blank" rel="noreferrer" className="block transition-opacity hover:opacity-70">
                {body}
              </a>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ul>
  );
}
