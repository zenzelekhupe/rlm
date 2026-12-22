import type { Metadata } from "next";
import Link from "next/link";
import { DocumentList, documentSelect } from "@/components/site/document-list";
import { PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Budgets and annual reports", description: "Municipal budgets, adjustment budgets, annual reports and performance reports." };

export default async function BudgetsPage() {
  const docs = must(await publicDb.from("documents").select(documentSelect).in("category", ["budget", "adjustment_budget", "annual_report", "performance_report"]).order("financial_year", { ascending: false, nullsFirst: false }).order("title"));
  const groups: [string, string[]][] = [["Budgets", ["budget"]], ["Adjustment budgets", ["adjustment_budget"]], ["Annual reports", ["annual_report"]], ["Performance reports", ["performance_report"]]];
  return (
    <>
      <PageHeader title="Budgets and annual reports" crumbs={[{ label: "Documents", href: "/documents" }, { label: "Budgets and annual reports" }]} intro="How the municipality raises and spends money, and what it delivered." />
      <div className="wrap mt-8">
        <section className="grid gap-px border-y-2 border-navy-900 bg-line md:grid-cols-3">
          {[["R7.957 billion", "total revenue"], ["R7.093 billion", "operating expenditure"], ["R449 million", "capital budget"]].map(([n, l]) => <div key={l} className="bg-white py-7 md:px-7 md:first:pl-0"><p className="tabular text-3xl font-semibold md:text-4xl">{n}</p><p className="mt-1 text-muted">{l}, 2026/27</p></div>)}
        </section>
        <p className="mt-3 text-sm text-muted">Source: <Link href="/documents/budget-speech-2026-27" className="text-link">Budget speech 2026/27</Link>.</p>
        <div className="mt-16 space-y-16">
          {groups.map(([title, cats]) => { const list = docs.filter((d) => cats.includes(d.category)); return list.length ? <section key={title} className="grid gap-x-14 gap-y-5 lg:grid-cols-[17rem_minmax(0,1fr)]"><h2 className="text-2xl font-semibold">{title}</h2><DocumentList documents={list} heading="h3" /></section> : null; })}
        </div>
      </div>
    </>
  );
}
