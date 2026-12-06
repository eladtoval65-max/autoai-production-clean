import { Link } from "wouter";
import { BRAND_LOGOS } from "../../../data/brandLogos";
import { MAKES } from "../../../data/generations";

/** One make: its logo (or an initials badge when the icon set has none) linking to that make's cars. */
function Brand({ id, name, he, hidden }: { id: string; name: string; he: string; hidden?: boolean }) {
  const logo = BRAND_LOGOS[id];
  return (
    <Link href={`/cars/${id}`} tabIndex={hidden ? -1 : undefined} aria-label={`רכבי ${he}`} title={he}
      className="flex h-14 w-24 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl text-white/80 no-underline hover:bg-white/10 hover:text-white">
      {logo
        ? <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden><path d={logo.path} /></svg>
        : <span className="grid h-7 w-7 place-items-center rounded-full border border-white/40 text-[11px] font-extrabold" aria-hidden>{name.slice(0, 2).toUpperCase()}</span>}
      <span className="max-w-full truncate text-[11px] font-semibold">{he}</span>
    </Link>
  );
}

/** Rotating strip of makes at the top of the home page: a tap goes straight to that make's cars. The duplicate set is hidden from assistive tech. */
export function BrandStrip() {
  return (
    <nav aria-label="בחירת יצרן" dir="ltr" className="brand-strip relative z-10 overflow-hidden border-b border-white/10 bg-black/30 text-white">
      <div className="brand-track py-1.5">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex" aria-hidden={copy === 1 || undefined}>
            {MAKES.map((m) => <Brand key={m.id} id={m.id} name={m.name} he={m.he} hidden={copy === 1} />)}
          </div>
        ))}
      </div>
    </nav>
  );
}
