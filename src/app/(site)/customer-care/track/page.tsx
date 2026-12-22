import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { readText } from "@/lib/content";
import { TrackForm } from "./track-form";

export const metadata: Metadata = { title: "Track a complaint", robots: { index: false } };

export default async function TrackPage({ searchParams }: PageProps<"/customer-care/track">) {
  return (
    <>
      <PageHeader title="Track a complaint" crumbs={[{ label: "Customer care", href: "/customer-care" }, { label: "Track a complaint" }]} intro="Enter your reference number and the phone number or email address that you gave when you reported the problem." />
      <TrackForm reference={readText((await searchParams).reference, 20)} />
    </>
  );
}
