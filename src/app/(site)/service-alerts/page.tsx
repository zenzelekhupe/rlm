import type { Metadata } from "next";
import Link from "next/link";
import { AlertItem } from "@/components/site/rows";
import { EmptyState, PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Service alerts", description: "Current and planned interruptions to municipal services in Rustenburg." };

export default async function AlertsPage() {
  const now = new Date().toISOString();
  const alerts = must(await publicDb.from("service_alerts").select("*").or(`ends_at.is.null,ends_at.gt."${now}"`).order("starts_at", { ascending: false }).limit(50));
  const current = alerts.filter((a) => a.starts_at <= now), planned = alerts.filter((a) => a.starts_at > now).reverse();
  return (
    <>
      <PageHeader title="Service alerts" crumbs={[{ label: "Municipal services", href: "/services" }, { label: "Service alerts" }]} intro="Interruptions and planned work that affect water, electricity, roads, refuse and municipal offices." />
      <div className="wrap mt-8 space-y-14">
        <section><h2 className="text-3xl font-semibold">Now</h2>{current.length ? <ul className="mt-6 grid gap-4 bg-mist p-4 sm:p-6 lg:grid-cols-2">{current.map((a) => <AlertItem key={a.id} alert={a} />)}</ul> : <div className="mt-6"><EmptyState title="There are no service alerts at the moment">If something is wrong in your street, <Link href="/customer-care/report" className="text-link">report it</Link>.</EmptyState></div>}</section>
        {planned.length ? <section><h2 className="text-3xl font-semibold">Coming up</h2><ul className="mt-6 grid gap-4 bg-mist p-4 sm:p-6 lg:grid-cols-2">{planned.map((a) => <AlertItem key={a.id} alert={a} />)}</ul></section> : null}
      </div>
    </>
  );
}
