import type { Metadata } from "next";
import Link from "next/link";
import { Filters, ResultCount } from "@/components/site/filters";
import { TenderItem } from "@/components/site/rows";
import { EmptyState, PageHeader, Pagination } from "@/components/ui";
import { getDepartments, likePattern, must, PAGE_SIZE, pageRange, readPage, readText } from "@/lib/content";
import { tenderStatuses } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Tenders and procurement", description: "Open and closed tenders of Rustenburg Local Municipality, with documents and closing dates." };
const categories = ["Services", "Goods", "Construction", "Consulting", "Quotation"];

export default async function TendersPage({ searchParams }: PageProps<"/tenders">) {
  const sp = await searchParams;
  const q = readText(sp.q), status = readText(sp.status), department = readText(sp.department), category = readText(sp.category), page = readPage(sp.page);
  const departments = await getDepartments();
  const now = new Date().toISOString();
  let query = publicDb.from("tenders").select("id, reference, title, closing_at, tender_status, is_demo, departments(name)", { count: "exact" });
  if (q) query = query.or(`title.ilike.${likePattern(q)},description.ilike.${likePattern(q)},reference.ilike.${likePattern(q)}`);
  if (status === "open") query = query.eq("tender_status", "open").gt("closing_at", now);
  else if (status === "closed") query = query.or(`tender_status.eq.closed,and(tender_status.eq.open,closing_at.lte."${now}")`);
  else if (status === "under_evaluation" || status === "awarded" || status === "cancelled") query = query.eq("tender_status", status);
  const dept = departments.find((d) => d.slug === department);
  if (dept) query = query.eq("department_id", dept.id);
  if (categories.includes(category)) query = query.eq("category", category);
  const result = await query.order("closing_at", { ascending: false }).range(...pageRange(page));
  const items = must(result), total = result.count ?? 0;
  return (
    <>
      <PageHeader title="Tenders and procurement" crumbs={[{ label: "Tenders" }]} intro="Current and past bids, with their documents. Bids are submitted by hand at Missionary Mpheni House, never through this website." />
      <div className="wrap mt-6">
        <Filters path="/tenders" query={q} placeholder="Bid number or description" filters={[
          { name: "status", label: "Status", any: "Any status", value: status, options: Object.entries(tenderStatuses) },
          { name: "department", label: "Department", any: "All departments", value: department, options: departments.map((d) => [d.slug, d.name]) },
          { name: "category", label: "Category", any: "All categories", value: category, options: categories.map((c) => [c, c]) },
        ]} />
        <ResultCount total={total} noun="tender" plural="tenders" />
        {items.length ? <ul className="mt-2 divide-y divide-line border-y-2 border-navy-900">{items.map((t) => <TenderItem key={t.id} tender={t} />)}</ul> : <div className="mt-4"><EmptyState title="No tenders match these filters">Clear the filters to see every published tender.</EmptyState></div>}
        <Pagination page={page} total={total} size={PAGE_SIZE} path="/tenders" params={{ q, status, department, category }} />
        <section className="mt-16 grid gap-x-16 gap-y-8 border-t-4 border-gold-500 bg-mist p-7 sm:p-10 lg:grid-cols-2">
          <div><h2 className="text-2xl font-semibold">Submitting a bid</h2><ul className="mt-4 list-[square] space-y-2 pl-5"><li>Place a hard copy and a USB copy in the bid box in the foyer of Missionary Mpheni House before the closing time.</li><li>Attend the briefing session if the tender says that it is compulsory.</li><li>Late bids are not accepted. Check the tender document for the full conditions.</li></ul></div>
          <div><h2 className="text-2xl font-semibold">Supply Chain Management</h2><p className="mt-4">Phone 014 590 3541 with questions about the bid process. For technical questions, use the contact person named in the tender.</p><p className="mt-3"><Link className="text-link" href="/tenders/archive">Tender archive: adverts, quotations and opening registers</Link></p><p className="mt-2"><Link className="text-link" href="/tenders/archive?category=bid_award">Awarded bids and deviations</Link></p><p className="mt-2"><Link className="text-link" href="/documents/supply-chain-management-policy">Supply Chain Management Policy</Link></p></div>
        </section>
      </div>
    </>
  );
}
