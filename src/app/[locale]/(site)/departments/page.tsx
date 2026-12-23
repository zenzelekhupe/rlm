import Link from "@/i18n/link";
import { PageHeader } from "@/components/ui";
import { getDepartments, getServices } from "@/i18n/content";
import { telHref } from "@/lib/format";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Departments", "The directorates of Rustenburg Local Municipality and how to reach them.");

export default async function DepartmentsPage() {
  const { t } = await getI18n();
  const [departments, services] = await Promise.all([getDepartments(), getServices()]);
  return (
    <>
      <PageHeader title={t("Departments")} crumbs={[{ label: t("Departments") }]} intro={t("Each directorate is responsible for a group of services. Choose one to see what it does and who to phone.")} />
      <ul className="wrap mt-6 grid border-t-2 border-navy-900 md:grid-cols-2 md:gap-x-14">
        {departments.map((d) => {
          const own = services.filter((s) => s.department_id === d.id);
          return (
            <li key={d.id} className="flex flex-col border-b border-line py-8">
              <h2 className="text-2xl font-semibold leading-snug"><Link href={`/departments/${d.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{d.name}</Link></h2>
              <p className="mt-2 max-w-xl flex-1 text-lg text-muted">{d.summary}</p>
              {own.length ? <p className="mt-3 max-w-xl leading-relaxed">{own.map((s, i) => <span key={s.id}>{i ? ", " : ""}<Link href={`/services/${s.slug}`} className="underline decoration-gold-500 underline-offset-4 hover:text-gold-700">{s.name}</Link></span>)}</p> : null}
              <p className="mt-4 flex flex-wrap gap-x-8 gap-y-1">{d.head_name ? <span>{d.head_title}: <strong className="font-semibold">{d.head_name}</strong></span> : <span className="text-muted">{d.head_title}: {t("to be confirmed")}</span>}{d.phone ? <a href={telHref(d.phone)} className="tabular text-link">{d.phone}</a> : null}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
