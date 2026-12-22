import type { Metadata } from "next";
import Link from "next/link";
import { AdminHeader } from "@/components/admin/bits";
import { MessageActions } from "@/components/admin/complaint-forms";
import { cx, EmptyState, Pagination } from "@/components/ui";
import { requireStaff } from "@/lib/admin/auth";
import { must, pageRange, readPage } from "@/lib/content";
import { formatDateTime, telHref } from "@/lib/format";
import { staffDb } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Contact messages" };

export default async function Messages({ searchParams }: { searchParams: Promise<{ view?: string; page?: string }> }) {
  const [staff, search] = await Promise.all([requireStaff("messages"), searchParams]);
  const handled = search.view === "handled", page = readPage(search.page), [from, to] = pageRange(page, 15);
  const result = await (await staffDb()).from("contact_messages").select("*", { count: "exact" }).eq("is_handled", handled).order("created_at", { ascending: handled ? false : true }).range(from, to);
  const rows = result.error?.code === "PGRST103" ? [] : must(result);
  const canWrite = staff.can("messages", true);
  return (
    <>
      <AdminHeader title="Contact messages" intro="Messages from the contact page. Reply by email or phone, then mark them as handled." />
      <div className="border border-line bg-white">
        <nav aria-label="Message lists" className="flex border-b border-line px-2">{[["", "Waiting"], ["handled", "Handled"]].map(([k, l]) => <Link key={l} href={`/admin/messages${k ? `?view=${k}` : ""}`} aria-current={handled === Boolean(k) ? "page" : undefined} className={cx("border-b-[3px] px-3.5 py-3", handled === Boolean(k) ? "border-gold-500 font-semibold" : "border-transparent text-muted hover:text-ink")}>{l}</Link>)}</nav>
        {rows.length ? <ul className="divide-y divide-line">{rows.map((m) => (
          <li key={m.id} className="p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-normal">{m.subject}</h2>
            <p className="text-sm text-muted">{m.full_name}, {formatDateTime(m.created_at)}</p>
            <p className="mt-3 max-w-3xl whitespace-pre-line break-words">{m.message}</p>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1"><a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`} className="text-link break-all">{m.email}</a>{m.phone ? <a href={telHref(m.phone)} className="text-link">{m.phone}</a> : null}</p>
            {canWrite ? <div className="mt-4"><MessageActions id={m.id} handled={m.is_handled} canDelete /></div> : null}
          </li>
        ))}</ul> : <div className="p-5"><EmptyState title={handled ? "No handled messages yet" : "No messages are waiting"} /></div>}
      </div>
      <Pagination page={page} total={result.count ?? 0} size={15} path="/admin/messages" params={{ view: handled ? "handled" : "" }} />
    </>
  );
}
