import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Facts, LinkButton, PageHeader } from "@/components/ui";
import { services } from "@/content/services";
import { getDepartments, unitsOf } from "@/lib/content";
import { telHref } from "@/lib/format";

const find = async (slug: string) => (await getDepartments()).find((d) => d.slug === slug);
export async function generateMetadata({ params }: PageProps<"/departments/[slug]">): Promise<Metadata> {
  const d = await find((await params).slug);
  return d ? { title: d.name, description: d.summary } : {};
}

export default async function DepartmentPage({ params }: PageProps<"/departments/[slug]">) {
  const d = await find((await params).slug);
  if (!d) notFound();
  const own = services.filter((s) => s.department === d.code);
  const units = unitsOf(d);
  return (
    <>
      <PageHeader title={d.name} crumbs={[{ label: "Departments", href: "/departments" }, { label: d.name }]} intro={d.summary} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-14">
          <section><h2 className="text-3xl font-semibold">What this department does</h2><ul className="mt-6 border-t border-line">{d.functions.map((f) => <li key={f} className="border-b border-line py-3.5 text-lg">{f}</li>)}</ul></section>
          {units.length ? <section><h2 className="text-3xl font-semibold">Phone a unit directly</h2><ul className="mt-6 grid gap-x-12 border-t border-line sm:grid-cols-2">{units.map((u) => <li key={u.name} className="flex justify-between gap-6 border-b border-line py-3.5"><span>{u.name}</span><a href={telHref(u.phone)} className="tabular text-link whitespace-nowrap">{u.phone}</a></li>)}</ul></section> : null}
          {own.length ? <section><h2 className="text-3xl font-semibold">Services</h2><ul className="mt-6 grid gap-x-12 border-t border-line sm:grid-cols-2">{own.map(({ slug, name, summary, icon: Icon }) => <li key={slug} className="group relative flex gap-4 border-b border-line py-5"><Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-7 shrink-0 text-navy-800" /><div><h3 className="text-lg font-semibold"><Link href={`/services/${slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{name}</Link></h3><p className="text-muted">{summary}</p></div></li>)}</ul></section> : null}
        </div>
        <aside className="self-start bg-mist p-7"><h2 className="text-xl font-semibold">Contact</h2><div className="mt-5"><Facts items={[[d.head_title ?? "Head", d.head_name ?? "Not listed on the municipal website"], ["Phone", d.phone ? <a key="p" href={telHref(d.phone)} className="tabular text-link">{d.phone}</a> : null], ["Email", d.email ? <a key="e" href={`mailto:${d.email}`} className="text-link break-all">{d.email}</a> : null], ["Office", d.location]]} /></div><LinkButton href="/customer-care/report" className="mt-6 w-full">Report a problem</LinkButton></aside>
      </div>
    </>
  );
}
