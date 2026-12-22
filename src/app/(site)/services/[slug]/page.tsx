import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LinkButton, PageHeader } from "@/components/ui";
import { findService } from "@/content/services";
import { getDepartments } from "@/lib/content";
import { telHref } from "@/lib/format";

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = findService((await params).slug);
  return s ? { title: s.name, description: s.summary } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = findService((await params).slug);
  if (!s) notFound();
  const department = (await getDepartments()).find((d) => d.code === s.department);
  return (
    <>
      <PageHeader title={s.name} crumbs={[{ label: "Municipal services", href: "/services" }, { label: s.name }]} intro={s.summary} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div>
          <p className="max-w-[44rem] font-serif text-xl leading-relaxed md:text-2xl">{s.intro}</p>
          {s.sections.map((x) => <section key={x.title} className="mt-11"><h2 className="text-2xl font-semibold">{x.title}</h2><ul className="mt-4 max-w-[44rem] list-[square] space-y-2.5 pl-5 text-lg marker:text-gold-700">{x.items.map((i) => <li key={i}>{i}</li>)}</ul></section>)}
          {s.links ? <section className="mt-11"><h2 className="text-2xl font-semibold">Related information</h2><ul className="mt-4 space-y-2.5">{s.links.map(([l, h]) => <li key={h}>{h.startsWith("http") ? <a href={h} target="_blank" rel="noreferrer" className="text-link">{l}<span className="sr-only"> (opens in a new tab)</span></a> : <Link href={h} className="text-link">{l}</Link>}</li>)}</ul></section> : null}
        </div>
        <aside className="self-start">
          <div className="bg-navy-900 p-7 text-white"><h2 className="text-xl font-semibold">Phone</h2><ul className="mt-3 divide-y divide-white/20">{s.contacts.map(([l, n]) => <li key={l + n} className="py-3"><span className="block text-navy-200">{l}</span><a href={telHref(n)} className="tabular text-2xl font-semibold hover:underline">{n}</a></li>)}</ul>{s.reportCategory ? <LinkButton href={`/customer-care/report?category=${s.reportCategory}`} variant="gold" className="mt-5 w-full">Report a problem online</LinkButton> : null}</div>
          {department ? <p className="mt-6">This service is run by <Link href={`/departments/${department.slug}`} className="text-link">{department.name}</Link>.</p> : null}
        </aside>
      </div>
    </>
  );
}
