import Link from "@/i18n/link";
import { Form } from "@/i18n/client";
import { LinkButton, PageHeader } from "@/components/ui";
import { getI18n } from "@/i18n/server";
export default async function NotFound() {
  const { t } = await getI18n();
  return <><PageHeader title={t("This page could not be found")} intro={t("The address may be wrong, or the page may have been moved or archived.")} /><div className="wrap mt-6"><Form action="/search" role="search" className="flex max-w-xl"><label htmlFor="nf" className="sr-only">{t("Search the website")}</label><input id="nf" name="q" type="search" required className="field rounded-r-none" placeholder={t("What are you looking for?")} /><button className="bg-navy-900 px-6 font-semibold text-white">{t("Search")}</button></Form><p className="mt-8 flex flex-wrap items-center gap-6"><LinkButton href="/">{t("Go to the homepage")}</LinkButton><Link href="/services" className="text-link">{t("Municipal services")}</Link><Link href="/contact" className="text-link">{t("Contact us")}</Link></p></div></>;
}
