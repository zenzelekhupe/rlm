import type { Metadata } from "next";
import Link from "next/link";
import { ContactLines, Portrait } from "@/components/site/person";
import { PageHeader } from "@/components/ui";
import { getDepartments, must, unitsOf } from "@/lib/content";
import { telHref } from "@/lib/format";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Municipal Manager", description: "The Municipal Manager and senior management of Rustenburg Local Municipality." };

export default async function MunicipalManagerPage() {
  const [result, departments] = await Promise.all([publicDb.from("leaders").select("*").eq("leadership_group", "administration").order("sort_order"), getDepartments()]);
  const [manager, ...directors] = must(result);
  const office = departments.find((d) => d.code === "OMM");
  return (
    <>
      <PageHeader title="Municipal Manager" crumbs={[{ label: "About us", href: "/about" }, { label: "Municipal Manager" }]} intro="The Municipal Manager heads the administration and is its accounting officer." />
      <div className="wrap mt-8">
        {manager ? <section className="grid gap-8 md:grid-cols-[17rem_1fr] md:items-center md:gap-14"><Portrait leader={manager} className="aspect-4/5 w-full max-w-72 text-7xl!" /><div><h2 className="text-3xl font-semibold leading-tight md:text-5xl">{manager.full_name}</h2><p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed">{manager.biography} The office leads strategic planning, performance management, legal services, internal audit and risk management.</p><ContactLines leader={manager} /><p className="mt-6"><Link href="/documents/municipal-manager-performance-agreement-2026-27" className="text-link">Performance agreement 2026/27</Link></p></div></section> : null}
        <div className="mt-20 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <section><h2 className="text-3xl font-semibold">Senior management</h2><ul className="mt-6 border-t border-line">{directors.map((l) => <li key={l.id} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-line py-4"><div><h3 className="text-lg font-semibold">{l.full_name}</h3><p className="text-muted">{l.position}</p></div>{l.phone ? <a href={telHref(l.phone)} className="tabular text-link">{l.phone}</a> : null}</li>)}</ul></section>
          {office ? <section><h2 className="text-3xl font-semibold">Units in this office</h2><ul className="mt-6 border-t border-line">{unitsOf(office).map((u) => <li key={u.name} className="flex justify-between gap-6 border-b border-line py-4"><span>{u.name}</span><a href={telHref(u.phone)} className="tabular text-link">{u.phone}</a></li>)}</ul></section> : null}
        </div>
      </div>
    </>
  );
}
