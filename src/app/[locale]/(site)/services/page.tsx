import Link from "@/i18n/link";
import { ServiceIcon } from "@/components/site/service-icon";
import { LinkButton, PageHeader } from "@/components/ui";
import { getServices } from "@/i18n/content";
import { serviceGroups } from "@/lib/labels";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Municipal services", "Water, electricity, refuse, roads, accounts, licences, housing and more.");

const anchor = (group: string) => group.toLowerCase().replace(/[^a-z]+/g, "-");

export default async function ServicesPage() {
  const { t } = await getI18n();
  const services = await getServices();
  const groups = [...new Set([...serviceGroups, ...services.map((s) => s.service_group)])].map((g) => ({ name: g, list: services.filter((s) => s.service_group === g) })).filter((g) => g.list.length);
  return (
    <>
      <PageHeader title={t("Municipal services")} crumbs={[{ label: t("Municipal services") }]} intro={t("Find out how a service works, what you need to apply, who to phone and how to report a problem.")}>
        <div className="mt-7 flex flex-wrap gap-3"><LinkButton href="/customer-care/report" variant="gold">{t("Report a problem")}</LinkButton><LinkButton href="/customer-care/track" variant="outlineLight">{t("Track a complaint")}</LinkButton></div>
      </PageHeader>
      <div className="wrap mt-8">
        <nav aria-label={t("Groups of services")} className="mb-12"><ul className="flex flex-wrap gap-x-7 gap-y-2">{groups.map((g) => <li key={g.name}><a href={`#${anchor(g.name)}`} className="text-link">{t(g.name)}</a></li>)}</ul></nav>
        <div className="space-y-16">
          {groups.map((g) => (
            <section key={g.name} id={anchor(g.name)} className="grid scroll-mt-28 gap-x-14 gap-y-5 border-t-2 border-navy-900 pt-7 lg:grid-cols-[17rem_1fr]">
              <h2 className="text-2xl font-semibold leading-tight">{t(g.name)}</h2>
              <ul className="grid gap-x-12 sm:grid-cols-2">
                {g.list.map((s) => (
                  <li key={s.slug} className="group relative flex gap-4 border-b border-line py-5"><ServiceIcon name={s.icon} className="mt-0.5 size-8 shrink-0 text-gold-700" /><div><h3 className="text-xl font-semibold leading-snug"><Link href={`/services/${s.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{s.name}</Link></h3><p className="mt-0.5 text-muted">{s.summary}</p></div></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
