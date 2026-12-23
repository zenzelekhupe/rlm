import Link from "@/i18n/link";
import { Filters, ResultCount } from "@/components/site/filters";
import { ConfirmNote } from "@/components/site/content-blocks";
import { EmptyState, PageHeader } from "@/components/ui";
import { readText } from "@/lib/content";
import { getContacts } from "@/i18n/content";
import { telHref } from "@/lib/format";
import { contactTopics } from "@/lib/labels";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Contact directory", "Phone numbers for every municipal service and office, in one searchable list.");

export default async function DirectoryPage({ searchParams }: PageProps<"/[locale]/contact/directory">) {
  const { t } = await getI18n();
  const sp = await searchParams;
  const q = readText(sp.q), topic = readText(sp.topic);
  const all = await getContacts();
  const topics = [...new Set([...contactTopics, ...all.map((c) => c.topic)])].filter((name) => all.some((c) => c.topic === name));
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = all.filter((c) => (!topic || c.topic === topic) && words.every((w) => `${c.name} ${c.topic} ${t(c.topic)} ${c.note ?? ""} ${c.phone ?? ""} ${c.person ?? ""}`.toLowerCase().includes(w)));
  return (
    <>
      <PageHeader title={t("Contact directory")} crumbs={[{ label: t("Contact"), href: "/contact" }, { label: t("Directory") }]} intro={t("Phone numbers for municipal services and offices. In an emergency, phone 112 from a cellphone.")} />
      <div className="wrap mt-6">
        <Filters path="/contact/directory" query={q} placeholder={t("Service, office or number")} filters={[{ name: "topic", label: t("Topic"), any: t("All topics"), value: topics.includes(topic) ? topic : "", options: topics.map((name) => [name, t(name)]) }]} />
        <ResultCount total={found.length} none={t("No contacts found")} one={t("1 contact")} many={t("{count} contacts", { count: found.length })} />
        {found.length ? <div className="mt-6 space-y-14">{topics.map((name) => { const list = found.filter((c) => c.topic === name); return list.length ? (
          <section key={name} className={`grid gap-x-14 gap-y-4 border-t-2 pt-6 lg:grid-cols-[17rem_1fr] ${name === "Emergencies" ? "border-danger" : "border-navy-900"}`}>
            <h2 className={`text-2xl font-semibold leading-tight ${name === "Emergencies" ? "text-danger" : ""}`}>{t(name)}</h2>
            <ul className="grid gap-x-12 md:grid-cols-2">{list.map((c) => (
              <li key={c.id} className="border-b border-line py-4">
                <h3 className="font-semibold">{c.name}</h3>
                {c.person ? <p className="text-muted">{c.person}</p> : null}
                <p className="flex flex-wrap items-baseline gap-x-4">{c.phone ? <a href={telHref(c.phone)} className="tabular text-link text-lg">{c.phone}</a> : null}{c.alternative_phone ? <span className="text-muted">{t("or")} <a href={telHref(c.alternative_phone)} className="tabular text-link">{c.alternative_phone}</a></span> : null}</p>
                {c.email ? <p><a href={`mailto:${c.email}`} className="text-link break-all">{c.email}</a></p> : null}
                {c.hours ? <p className="text-sm text-muted">{c.hours}</p> : null}
                {c.note ? <p className="text-sm text-muted">{c.note}</p> : null}
                {c.needs_confirmation ? <ConfirmNote /> : null}
              </li>
            ))}</ul>
          </section>
        ) : null; })}</div> : <div className="mt-4"><EmptyState title={t("No contacts match your search")}>{t("Try a general word such as water, licence or library, or clear the filters.")}</EmptyState></div>}
        <section className="mt-16 grid gap-x-16 gap-y-6 bg-mist p-7 sm:p-10 lg:grid-cols-2"><div><h2 className="text-2xl font-semibold">{t("Report a problem")}</h2><p className="mt-3">{t("Log it online, or phone customer care and keep the reference number. Without a number, nobody can follow the complaint.")}</p><p className="mt-4"><Link href="/customer-care/report" className="text-link">{t("Report a problem online")}</Link></p></div><div><h2 className="text-2xl font-semibold">{t("Looking for a department or place?")}</h2><ul className="mt-4 space-y-2.5"><li><Link href="/departments" className="text-link">{t("Departments and directors")}</Link></li><li><Link href="/libraries" className="text-link">{t("Libraries")}</Link></li><li><Link href="/facilities" className="text-link">{t("Halls, sports grounds, parks and cemeteries")}</Link></li></ul></div></section>
      </div>
    </>
  );
}
