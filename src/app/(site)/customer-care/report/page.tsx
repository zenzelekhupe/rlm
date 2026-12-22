import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { readText } from "@/lib/content";
import { complaintCategories } from "@/lib/labels";
import { ReportForm } from "./report-form";

export const metadata: Metadata = { title: "Report a problem", description: "Report a water, electricity, road, refuse, sewer or other municipal problem." };

export default async function ReportPage({ searchParams }: PageProps<"/customer-care/report">) {
  const category = readText((await searchParams).category);
  return (
    <>
      <PageHeader title="Report a problem" crumbs={[{ label: "Customer care", href: "/customer-care" }, { label: "Report a problem" }]} intro="Is there danger to life? Do not use this form. Phone 014 590 3232 or 112." />
      <ReportForm category={category in complaintCategories ? category : ""} />
    </>
  );
}
