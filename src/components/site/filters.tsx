import Link from "next/link";
import { buttonClass } from "@/components/ui";

type Filter = { name: string; label: string; options: [string, string][]; value: string; any: string };

/** Plain GET form: filters work without JavaScript and every result page has a shareable address. */
export function Filters({ path, query, filters, placeholder, keep = {} }: { path: string; query: string; filters: Filter[]; placeholder: string; keep?: Record<string, string> }) {
  const active = Boolean(query || filters.some((f) => f.value));
  return (
    <form action={path} role="search" className="flex flex-wrap items-end gap-x-4 gap-y-4 bg-mist p-5 sm:p-6">
      {Object.entries(keep).map(([name, value]) => (value ? <input key={name} type="hidden" name={name} value={value} /> : null))}
      <div className="min-w-60 flex-[2]">
        <label htmlFor="q" className="mb-1 block text-sm font-semibold">Search</label>
        <input id="q" name="q" type="search" defaultValue={query} maxLength={100} placeholder={placeholder} className="field" />
      </div>
      {filters.map((f) => (
        <div key={f.name} className="min-w-40 flex-1">
          <label htmlFor={f.name} className="mb-1 block text-sm font-semibold">{f.label}</label>
          <select id={f.name} name={f.name} defaultValue={f.value} key={f.value} className="field">
            <option value="">{f.any}</option>
            {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      ))}
      <button className={buttonClass("primary", "min-h-[2.875rem]!")}>Search</button>
      {active ? <Link href={path} className="text-link self-center">Clear</Link> : null}
    </form>
  );
}

export function ResultCount({ total, noun, plural }: { total: number; noun: string; plural: string }) {
  return <p role="status" className="mt-7 text-muted">{total === 0 ? `No ${plural} found` : total === 1 ? `1 ${noun}` : `${total} ${plural}`}</p>;
}
