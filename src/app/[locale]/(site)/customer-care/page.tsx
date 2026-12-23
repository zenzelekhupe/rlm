import Link from "@/i18n/link";
import { LinkButton, PageHeader } from "@/components/ui";
import { getSettings } from "@/i18n/content";
import { telHref } from "@/lib/format";
import { complaintStatuses, complaintStatusHelp } from "@/lib/labels";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Customer care", "Report a municipal problem, follow its progress or phone customer care.");

export default async function CustomerCarePage() {
  const { t, rich } = await getI18n();
  const s = await getSettings();
  return (
    <>
      <PageHeader title={t("Customer care")} crumbs={[{ label: t("Municipal services"), href: "/services" }, { label: t("Customer care") }]} intro={t("Report a problem with a municipal service and follow it until it has been resolved.")} />
      <div className="wrap mt-8">
        <div className="grid border-2 border-navy-900 lg:grid-cols-2">
          <section className="bg-navy-900 p-8 text-white sm:p-12"><h2 className="text-3xl font-semibold leading-tight">{t("Report a problem")}</h2><p className="mt-4 max-w-md text-lg text-navy-100">{t("Tell us what is wrong and where. You can add photos. You get a reference number at the end.")}</p><LinkButton href="/customer-care/report" variant="gold" className="mt-7">{t("Start a report")}</LinkButton></section>
          <section className="p-8 sm:p-12"><h2 className="text-3xl font-semibold leading-tight">{t("Track a complaint")}</h2><p className="mt-4 max-w-md text-lg text-muted">{t("Use your reference number and the phone number or email address that you gave.")}</p><LinkButton href="/customer-care/track" className="mt-7">{t("Check progress")}</LinkButton></section>
        </div>
        <div className="mt-20 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <section><h2 className="text-3xl font-semibold">{t("What happens to a complaint")}</h2><ol className="mt-7">{Object.entries(complaintStatuses).map(([k, label], i, a) => <li key={k} className="relative flex gap-6 pb-7 last:pb-0">{i < a.length - 1 ? <span aria-hidden className="absolute left-[1.0625rem] top-9 h-full w-0.5 bg-gold-500" /> : null}<span className="tabular z-10 grid size-9 shrink-0 place-items-center rounded-full bg-navy-900 font-semibold text-white">{i + 1}</span><div><h3 className="text-xl font-semibold">{t(label)}</h3><p className="text-muted">{t(complaintStatusHelp[k as keyof typeof complaintStatusHelp])}</p></div></li>)}</ol></section>
          <aside className="self-start bg-mist p-7"><h2 className="text-xl font-semibold">{t("Phone customer care")}</h2><p className="mt-3"><a href={telHref(s.customer_care)} className="tabular text-3xl font-semibold text-navy-900 hover:underline">{s.customer_care}</a></p><p className="mt-3">{t("Choose option 2. Then choose 1 to log a complaint or 2 to follow up.")}</p><h2 className="mt-8 text-xl font-semibold">{t("In an emergency")}</h2><p className="mt-2">{rich("For fire, injury, exposed electricity or danger to life, phone <a>{number}</a> or 112 from a cellphone.", { a: (x) => <a href={telHref(s.emergency_fire)} className="tabular text-link">{x}</a> }, { number: s.emergency_fire })}</p><p className="mt-6"><Link href="/contact" className="text-link">{t("All contact details")}</Link></p><p className="mt-2"><Link href="/contact/directory" className="text-link">{t("Contact directory")}</Link></p></aside>
        </div>
      </div>
    </>
  );
}
