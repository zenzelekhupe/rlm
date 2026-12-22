import Link from "next/link";
import type { ReactNode } from "react";
import { Badge, cx, type Tone } from "@/components/ui";
import type { Enums } from "@/lib/database.types";
import { complaintPriorities, complaintStatuses, publishStatuses } from "@/lib/labels";

export function AdminHeader({ title, intro, back, children }: { title: ReactNode; intro?: ReactNode; back?: { href: string; label: string }; children?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="min-w-0">
        {back ? <Link href={back.href} className="text-sm font-semibold text-navy-800 underline underline-offset-4">{back.label}</Link> : null}
        <h1 className="mt-1 break-words text-2xl font-semibold leading-tight md:text-[1.75rem]">{title}</h1>
        {intro ? <p className="mt-1 max-w-2xl text-muted">{intro}</p> : null}
      </div>
      {children ? <div className="flex flex-wrap items-center gap-3">{children}</div> : null}
    </header>
  );
}

export function Panel({ title, action, children, className, flush }: { title?: string; action?: ReactNode; children: ReactNode; className?: string; flush?: boolean }) {
  return (
    <section className={cx("min-w-0 border border-line bg-white", className)}>
      {title ? <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line px-5 py-3.5"><h2 className="text-lg font-semibold leading-snug tracking-normal">{title}</h2>{action}</div> : null}
      <div className={flush ? "" : "p-5"}>{children}</div>
    </section>
  );
}

export const smallButton = "inline-flex min-h-10 items-center justify-center gap-2 rounded-xs border border-navy-900 bg-white px-4 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white disabled:opacity-60";
export const smallPrimary = "inline-flex min-h-10 items-center justify-center gap-2 rounded-xs bg-navy-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60";
export const smallDanger = "inline-flex min-h-10 items-center justify-center gap-2 rounded-xs border border-danger bg-white px-4 text-sm font-semibold text-danger transition-colors hover:bg-danger hover:text-white disabled:opacity-60";

export function Notice({ tone = "success", children }: { tone?: "success" | "danger" | "gold"; children: ReactNode }) {
  const tones = { success: "border-success bg-success-soft", danger: "border-danger bg-danger-soft", gold: "border-gold-500 bg-gold-100" };
  return <div role={tone === "danger" ? "alert" : "status"} className={cx("mb-6 border-l-4 px-5 py-3", tones[tone])}>{children}</div>;
}

export function DataTable({ caption, head, children, compact }: { caption: string; head: string[]; children: ReactNode; compact?: boolean }) {
  return (
    <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className={cx("w-full border-collapse text-left text-[0.9375rem]", compact ? "min-w-[24rem]" : "min-w-[44rem]")}>
        <caption className="sr-only">{caption}</caption>
        <thead><tr className="border-b border-line bg-mist">{head.map((h) => <th key={h} scope="col" className="whitespace-nowrap px-4 py-2.5 text-sm first:pl-5 last:pr-5 font-semibold text-muted">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}
export const cell = "px-4 py-3 align-top first:pl-5 last:pr-5";

const publishTone: Record<string, Tone> = { draft: "gold", published: "success", archived: "neutral" };
export const PublishBadge = ({ status }: { status: string }) => <Badge tone={publishTone[status] ?? "neutral"}>{publishStatuses[status as Enums<"publish_status">] ?? status}</Badge>;

const statusTone: Record<Enums<"complaint_status">, Tone> = { submitted: "gold", received: "gold", assigned: "navy", in_progress: "navy", resolved: "success", closed: "neutral" };
export const ComplaintBadge = ({ status }: { status: Enums<"complaint_status"> }) => <Badge tone={statusTone[status]}>{complaintStatuses[status]}</Badge>;
export const PriorityBadge = ({ priority }: { priority: Enums<"complaint_priority"> }) =>
  priority === "urgent" || priority === "high" ? <Badge tone={priority === "urgent" ? "danger" : "gold"}>{complaintPriorities[priority]}</Badge> : <span>{complaintPriorities[priority]}</span>;

/** Horizontal bars with the value written next to each bar, so colour carries no meaning. */
export function BarList({ rows, empty }: { rows: { label: string; value: number; href?: string }[]; empty: string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.some((r) => r.value)) return <p className="text-muted">{empty}</p>;
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="flex items-baseline justify-between gap-4 text-[0.9375rem]">{r.href ? <Link href={r.href} className="underline-offset-4 hover:underline">{r.label}</Link> : <span>{r.label}</span>}<span className="tabular font-semibold">{r.value}</span></div>
          <div className="mt-1 h-2 bg-navy-100"><div className="h-full rounded-r-xs bg-navy-600" style={{ width: `${(r.value / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}

export function ColumnChart({ rows, label }: { rows: { label: string; value: number }[]; label: string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="overflow-x-auto"><ul aria-label={label} className="flex h-56 items-end gap-3" style={{ minWidth: `${rows.length * 3}rem` }}>
      {rows.map((r) => (
        <li key={r.label} className="flex h-full flex-1 flex-col justify-end text-center" title={`${r.label}: ${r.value}`}>
          <span className="tabular text-sm font-semibold">{r.value}</span>
          <span aria-hidden className="mx-auto mt-1 block w-full max-w-10 rounded-t-xs bg-navy-600 transition-colors hover:bg-gold-500" style={{ height: `${(r.value / max) * 75}%`, minHeight: r.value ? 2 : 0 }} />
          <span className="border-t border-[#8b95a3] pt-1.5 text-xs text-muted">{r.label}</span>
        </li>
      ))}
    </ul></div>
  );
}
