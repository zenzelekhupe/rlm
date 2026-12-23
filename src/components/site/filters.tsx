import Link, { Form, T } from "@/i18n/client";
import { buttonClass } from "@/components/ui";

type Filter = { name: string; label: string; options: [string, string][]; value: string; any: string };

/** Plain GET form: filters work without JavaScript and every result page has a shareable address. */
export function Filters({ path, query, filters, placeholder, keep = {} }: { path: string; query: string; filters: Filter[]; placeholder: string; keep?: Record<string, string> }) {
  const active = Boolean(query || filters.some((f) => f.value));
  return (
    <Form action={path} role="search" className="flex flex-wrap items-end gap-x-4 gap-y-4 bg-mist p-5 sm:p-6">
      {Object.entries(keep).map(([name, value]) => (value ? <input key={name} type="hidden" name={name} value={value} /> : null))}
      <div className="min-w-60 flex-[2]">
        <label htmlFor="q" className="mb-1 block text-sm font-semibold"><T text="Search" /></label>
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
      <button className={buttonClass("primary", "min-h-[2.875rem]!")}><T text="Search" /></button>
      {active ? <Link href={path} className="text-link self-center"><T text="Clear" /></Link> : null}
    </Form>
  );
}

/** Takes whole sentences, because languages build the plural in different ways. */
export function ResultCount({ total, none, one, many }: { total: number; none: string; one: string; many: string }) {
  return <p role="status" className="mt-7 text-muted">{total === 0 ? none : total === 1 ? one : many}</p>;
}
