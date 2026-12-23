import Link from "@/i18n/link";
import { ConfirmNote, PhoneList } from "@/components/site/content-blocks";
import { ContactLines, Portrait } from "@/components/site/person";
import { PageHeader } from "@/components/ui";
import { must, unitsOf } from "@/lib/content";
import { getDepartments } from "@/i18n/content";
import { publicDb } from "@/lib/supabase/public";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Municipal Manager and directors", "The Municipal Manager and senior management of Rustenburg Local Municipality.");

export default async function MunicipalManagerPage() {
  const { t, rows } = await getI18n();
  const [result, departments] = await Promise.all([publicDb.from("leaders").select("*").eq("leadership_group", "administration").order("sort_order"), getDepartments()]);
  const [manager, ...directors] = rows("leaders", must(result));
  const office = departments.find((d) => d.code === "OMM");
  return (
    <>
      <PageHeader title={t("Municipal Manager and directors")} crumbs={[{ label: t("About us"), href: "/about" }, { label: t("Municipal Manager") }]} intro={t("The Municipal Manager heads the administration and is its accounting officer. Each director leads a department.")} />
      <div className="wrap mt-8">
        {manager ? <section className="grid gap-8 md:grid-cols-[20rem_1fr] md:items-center md:gap-14"><Portrait leader={manager} priority className="aspect-4/5 w-full max-w-80 text-7xl!" /><div><p className="text-lg font-semibold text-gold-700">{manager.position}</p><h2 className="mt-1 text-3xl font-semibold leading-tight md:text-5xl">{manager.full_name}</h2><p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed">{manager.biography} {t("The office leads strategic planning, performance management, legal services, internal audit and risk management.")}</p><ContactLines leader={manager} /><p className="mt-6"><Link href="/documents/municipal-manager-performance-agreement-2026-27" className="text-link">{t("Performance agreement 2026/27")}</Link></p></div></section> : null}
        <section className="mt-20"><h2 className="text-3xl font-semibold">{t("Senior management")}</h2>
          <ul className="mt-9 grid gap-x-12 gap-y-12 md:grid-cols-2">{directors.map((l) => { const d = departments.find((x) => x.id === l.department_id); return (
            <li key={l.id} className="flex gap-6"><Portrait leader={l} className="aspect-4/5 w-28 shrink-0 self-start sm:w-36" /><div><h3 className="text-xl font-semibold leading-snug">{l.full_name}</h3><p className="text-gold-700">{l.position}</p>{l.biography ? <p className="mt-2 text-muted">{l.biography}</p> : null}<ContactLines leader={l} />{d ? <p className="mt-2"><Link href={`/departments/${d.slug}`} className="text-link">{d.name}<span className="sr-only">{t(", department page")}</span></Link></p> : null}{l.needs_confirmation && l.confirmation_note ? <ConfirmNote>{l.confirmation_note}</ConfirmNote> : null}</div></li>
          ); })}</ul>
        </section>
        <div className="mt-20 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {office ? <section><h2 className="text-3xl font-semibold">{t("Units in the Municipal Manager's office")}</h2><PhoneList items={unitsOf(office)} className="mt-6" /></section> : null}
          <section className="self-start bg-mist p-7 sm:p-9"><h2 className="text-2xl font-semibold">{t("Performance agreements")}</h2><p className="mt-3 text-muted">{t("Senior managers sign an agreement each year with targets that council and the public can check.")}</p><p className="mt-5"><Link href="/documents?category=performance_agreement" className="text-link">{t("Performance agreements and plans")}</Link></p></section>
        </div>
      </div>
    </>
  );
}
