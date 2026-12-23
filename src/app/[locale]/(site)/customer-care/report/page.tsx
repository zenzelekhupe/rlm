import { PageHeader } from "@/components/ui";
import { readText } from "@/lib/content";
import { complaintCategories } from "@/lib/labels";
import { getI18n, pageMetadata } from "@/i18n/server";
import { ReportForm } from "./report-form";

export const generateMetadata = pageMetadata("Report a problem", "Report a water, electricity, road, refuse, sewer or other municipal problem.");

export default async function ReportPage({ searchParams }: PageProps<"/[locale]/customer-care/report">) {
  const { t } = await getI18n();
  const category = readText((await searchParams).category);
  return (
    <>
      <PageHeader title={t("Report a problem")} crumbs={[{ label: t("Customer care"), href: "/customer-care" }, { label: t("Report a problem") }]} intro={t("Is there danger to life? Do not use this form. Phone 014 590 3232 or 112.")} />
      <ReportForm category={category in complaintCategories ? category : ""} />
    </>
  );
}
