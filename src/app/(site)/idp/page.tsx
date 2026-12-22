import type { Metadata } from "next";
import Link from "next/link";
import { DocumentList, documentSelect } from "@/components/site/document-list";
import { PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Integrated Development Plan", description: "The Integrated Development Plan of Rustenburg Local Municipality and how to take part." };

const steps = [["Analysis", "Communities and officials identify needs and problems in each ward."], ["Strategies", "Council agrees on its vision, objectives and priorities."], ["Projects", "Departments prepare projects with locations, costs and targets."], ["Integration", "Projects are checked against the budget and sector plans."], ["Approval", "A draft is published for comment before council adopts the final plan."]];

export default async function IdpPage() {
  const docs = must(await publicDb.from("documents").select(documentSelect).in("category", ["idp", "sdbip"]).order("published_on", { ascending: false }));
  return (
    <>
      <PageHeader title="Integrated Development Plan" crumbs={[{ label: "Documents", href: "/documents" }, { label: "IDP" }]} intro="The IDP is the five-year plan that guides all municipal planning, budgets and projects. It is reviewed every year." />
      <div className="wrap mt-8 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div className="space-y-16">
          <section><h2 className="text-3xl font-semibold">IDP and implementation documents</h2><div className="mt-6"><DocumentList documents={docs} heading="h3" /></div></section>
          <section><h2 className="text-3xl font-semibold">How the plan is made</h2><ol className="mt-6 border-t border-line">{steps.map(([t, d], i) => <li key={t} className="grid gap-x-6 border-b border-line py-5 sm:grid-cols-[2rem_10rem_1fr]"><span className="tabular text-xl font-semibold text-gold-700">{i + 1}</span><h3 className="text-xl font-semibold">{t}</h3><p className="text-muted">{d}</p></li>)}</ol></section>
        </div>
        <aside className="self-start bg-navy-900 p-8 text-white"><h2 className="text-2xl font-semibold leading-tight">Preparing the 2027 to 2032 plan</h2><p className="mt-4 text-navy-100">Work on the next five-year IDP has started. The process plan shows when residents and organisations can take part.</p><p className="mt-5"><Link href="/documents/idp-budget-and-pms-process-plan-2027-to-2032" className="font-semibold underline decoration-gold-400 decoration-2 underline-offset-[0.3em] hover:text-gold-400">Read the process plan</Link></p><p className="mt-3"><Link href="/participation" className="font-semibold underline decoration-gold-400 decoration-2 underline-offset-[0.3em] hover:text-gold-400">How to take part</Link></p><p className="mt-7 border-t border-white/20 pt-5 text-navy-100">IDP unit<br /><a href="tel:+27145903251" className="tabular text-2xl font-semibold text-white hover:underline">014 590 3251</a></p></aside>
      </div>
    </>
  );
}
