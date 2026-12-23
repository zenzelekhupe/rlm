import { PageHeader } from "@/components/ui";
import { readText } from "@/lib/content";
import { getI18n, pageMetadata } from "@/i18n/server";
import { TrackForm } from "./track-form";

export const generateMetadata = pageMetadata("Track a complaint", undefined, { robots: { index: false } });

export default async function TrackPage({ searchParams }: PageProps<"/[locale]/customer-care/track">) {
  const { t } = await getI18n();
  return (
    <>
      <PageHeader title={t("Track a complaint")} crumbs={[{ label: t("Customer care"), href: "/customer-care" }, { label: t("Track a complaint") }]} intro={t("Enter your reference number and the phone number or email address that you gave when you reported the problem.")} />
      <TrackForm reference={readText((await searchParams).reference, 20)} />
    </>
  );
}
