import Link from "@/i18n/link";
import { FigureRow, SourceLine } from "@/components/site/content-blocks";
import { DocumentList, documentSelect } from "@/components/site/document-list";
import { PageHeader } from "@/components/ui";
import { must } from "@/lib/content";
import { getStatistics } from "@/i18n/content";
import type { Enums } from "@/lib/database.types";
import { publicDb } from "@/lib/supabase/public";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Budgets and annual reports", "Municipal budgets, adjustment budgets, annual reports, financial reports and performance reports.");

const groups: [Enums<"document_category">, string, string][] = [
  ["budget", msg("Budgets"), msg("What council approved to raise and spend each year.")],
  ["adjustment_budget", msg("Adjustment budgets"), msg("Changes to the budget during the year.")],
  ["annual_report", msg("Annual reports"), msg("What the municipality achieved and how it used its money.")],
  ["financial_report", msg("Financial reports"), msg("Reports to council on income, spending and the budget.")],
  ["performance_report", msg("Performance reports"), msg("Results against the targets of the year.")],
  ["valuation_roll", msg("Valuation rolls"), msg("The property values on which rates are based.")],
];

export default async function BudgetsPage() {
  const { t, rich } = await getI18n();
  const [stats, ...lists] = await Promise.all([
    getStatistics(),
    ...groups.map(([c]) => publicDb.from("documents").select(documentSelect, { count: "exact" }).eq("category", c).order("financial_year", { ascending: false, nullsFirst: false }).order("published_on", { ascending: false, nullsFirst: false }).order("title").limit(5)),
  ]);
  const budget = stats.filter((s) => s.topic === "budget");
  return (
    <>
      <PageHeader title={t("Budgets and annual reports")} crumbs={[{ label: t("Documents"), href: "/documents" }, { label: t("Budgets and annual reports") }]} intro={t("How the municipality raises and spends money, and what it delivered.")} />
      <div className="wrap mt-8">
        <FigureRow rows={budget} className="lg:grid-cols-3!" /><SourceLine rows={budget} />
        <div className="mt-16 space-y-16">
          {groups.map(([category, title, intro], i) => { const list = must(lists[i]), total = lists[i].count ?? 0; return list.length ? (
            <section key={category} className="grid gap-x-14 gap-y-5 lg:grid-cols-[17rem_minmax(0,1fr)]"><div><h2 className="text-2xl font-semibold">{t(title)}</h2><p className="mt-2 text-muted">{t(intro)}</p></div><div><DocumentList documents={list} heading="h3" />{total > list.length ? <p className="mt-5"><Link href={`/documents?category=${category}`} className="text-link">{t("All {total} documents", { total })}<span className="sr-only">: {t(title)}</span></Link></p> : null}</div></section>
          ) : null; })}
        </div>
        <p className="mt-14 max-w-3xl border-l-4 border-gold-500 bg-mist px-5 py-4">{rich("The official website has no separate annual financial statements. Ask the Budget and Treasury Office for them, or <a>request a record</a>.", { a: (x) => <Link href="/privacy-and-paia#paia" className="text-link">{x}</Link> })}</p>
      </div>
    </>
  );
}
