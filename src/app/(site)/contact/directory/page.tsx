import type { Metadata } from "next";
import Link from "next/link";
import { Filters, ResultCount } from "@/components/site/filters";
import { ConfirmNote } from "@/components/site/content-blocks";
import { EmptyState, PageHeader } from "@/components/ui";
import { getContacts, readText } from "@/lib/content";
import { telHref } from "@/lib/format";
import { contactTopics } from "@/lib/labels";

export const metadata: Metadata = { title: "Contact directory", description: "Phone numbers for every municipal service and office, in one searchable list." };

export default async function DirectoryPage({ searchParams }: PageProps<"/contact/directory">) {
  const sp = await searchParams;
  const q = readText(sp.q), topic = readText(sp.topic);
  const all = await getContacts();
  const topics = [...new Set([...contactTopics, ...all.map((c) => c.topic)])].filter((t) => all.some((c) => c.topic === t));
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = all.filter((c) => (!topic || c.topic === topic) && words.every((w) => `${c.name} ${c.topic} ${c.note ?? ""} ${c.phone ?? ""} ${c.person ?? ""}`.toLowerCase().includes(w)));
  return (
    <>
      <PageHeader title="Contact directory" crumbs={[{ label: "Contact", href: "/contact" }, { label: "Directory" }]} intro="Phone numbers for municipal services and offices. In an emergency, phone 112 from a cellphone." />
      <div className="wrap mt-6">
        <Filters path="/contact/directory" query={q} placeholder="Service, office or number" filters={[{ name: "topic", label: "Topic", any: "All topics", value: topics.includes(topic) ? topic : "", options: topics.map((t) => [t, t]) }]} />
        <ResultCount total={found.length} noun="contact" plural="contacts" />
        {found.length ? <div className="mt-6 space-y-14">{topics.map((t) => { const list = found.filter((c) => c.topic === t); return list.length ? (
          <section key={t} className={`grid gap-x-14 gap-y-4 border-t-2 pt-6 lg:grid-cols-[17rem_1fr] ${t === "Emergencies" ? "border-danger" : "border-navy-900"}`}>
            <h2 className={`text-2xl font-semibold leading-tight ${t === "Emergencies" ? "text-danger" : ""}`}>{t}</h2>
            <ul className="grid gap-x-12 md:grid-cols-2">{list.map((c) => (
              <li key={c.id} className="border-b border-line py-4">
                <h3 className="font-semibold">{c.name}</h3>
                {c.person ? <p className="text-muted">{c.person}</p> : null}
                <p className="flex flex-wrap items-baseline gap-x-4">{c.phone ? <a href={telHref(c.phone)} className="tabular text-link text-lg">{c.phone}</a> : null}{c.alternative_phone ? <span className="text-muted">or <a href={telHref(c.alternative_phone)} className="tabular text-link">{c.alternative_phone}</a></span> : null}</p>
                {c.email ? <p><a href={`mailto:${c.email}`} className="text-link break-all">{c.email}</a></p> : null}
                {c.hours ? <p className="text-sm text-muted">{c.hours}</p> : null}
                {c.note ? <p className="text-sm text-muted">{c.note}</p> : null}
                {c.needs_confirmation ? <ConfirmNote /> : null}
              </li>
            ))}</ul>
          </section>
        ) : null; })}</div> : <div className="mt-4"><EmptyState title="No contacts match your search">Try a general word such as water, licence or library, or clear the filters.</EmptyState></div>}
        <section className="mt-16 grid gap-x-16 gap-y-6 bg-mist p-7 sm:p-10 lg:grid-cols-2"><div><h2 className="text-2xl font-semibold">Report a problem</h2><p className="mt-3">Log it online, or phone customer care and keep the reference number. Without a number, nobody can follow the complaint.</p><p className="mt-4"><Link href="/customer-care/report" className="text-link">Report a problem online</Link></p></div><div><h2 className="text-2xl font-semibold">Looking for a department or place?</h2><ul className="mt-4 space-y-2.5"><li><Link href="/departments" className="text-link">Departments and directors</Link></li><li><Link href="/libraries" className="text-link">Libraries</Link></li><li><Link href="/facilities" className="text-link">Halls, sports grounds, parks and cemeteries</Link></li></ul></div></section>
      </div>
    </>
  );
}
