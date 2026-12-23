"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Check } from "lucide-react";
import { Button, Facts } from "@/components/ui";
import { ErrorSummary, TextField } from "@/components/ui/form";
import { complaintCategories, complaintStatuses, complaintStatusHelp } from "@/lib/labels";
import { useI18n } from "@/i18n/client";
import { msg } from "@/i18n/translate";
import { trackComplaint, type TrackedComplaint, type TrackResult } from "../actions";

const order = Object.keys(complaintStatuses) as (keyof typeof complaintStatuses)[];

function Progress({ complaint: c }: { complaint: TrackedComplaint }) {
  const { t, formatDate, formatDateTime } = useI18n();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, [c]);
  const at = order.indexOf(c.status as never);
  return (
    <section className="mt-14 border-t-2 border-navy-900 pt-9">
      <h2 ref={heading} tabIndex={-1} className="tabular text-3xl font-semibold outline-none">{c.reference}</h2>
      <p className="mt-2 text-lg"><strong className="font-semibold">{t(complaintStatuses[order[at]])}.</strong> {t(complaintStatusHelp[order[at]])}</p>
      <ol className="mt-8 grid gap-y-3 sm:grid-cols-6">
        {order.map((s, i) => <li key={s} aria-current={i === at ? "step" : undefined} className={`flex items-center gap-2.5 sm:block sm:border-t-4 sm:pr-2 sm:pt-3 ${i <= at ? "border-gold-500 font-semibold" : "border-line text-muted"}`}><span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-full sm:hidden ${i <= at ? "bg-gold-500 text-navy-950" : "bg-line"}`}>{i <= at ? <Check className="size-4" /> : null}</span>{t(complaintStatuses[s])}<span className="sr-only">{i < at ? ` ${t("(done)")}` : i === at ? ` ${t("(current)")}` : ""}</span></li>)}
      </ol>
      <div className="mt-11 grid gap-x-16 gap-y-10 md:grid-cols-2">
        <div><Facts items={[[t("Type"), t(complaintCategories[c.category as keyof typeof complaintCategories])], [t("Ward"), c.ward_number ? String(c.ward_number) : null], [t("Reported"), formatDateTime(c.submitted_at)], [t("Last updated"), formatDateTime(c.updated_at)], [t("Department"), c.department ? t(c.department) : t("Not assigned yet")]]} />{c.resolution ? <div className="mt-6 border-l-4 border-success bg-success-soft p-5"><h3 className="font-semibold">{t("How it was resolved")}</h3><p className="mt-1">{c.resolution}</p></div> : null}</div>
        <div><h3 className="text-xl font-semibold">{t("History")}</h3><ol className="mt-4 border-l-2 border-line pl-6">{[...c.events].reverse().map((e, i) => <li key={i} className="relative pb-6 last:pb-0"><span aria-hidden className="absolute -left-[1.94rem] top-1.5 size-3 rounded-full bg-gold-500 ring-4 ring-white" /><p className="font-semibold">{t(complaintStatuses[e.status as keyof typeof complaintStatuses])}</p><p className="text-sm text-muted">{formatDate(e.at)}</p>{e.message ? <p className="mt-1">{e.message}</p> : null}</li>)}</ol></div>
      </div>
    </section>
  );
}

export function TrackForm({ reference }: { reference: string }) {
  const { t } = useI18n();
  const [result, setResult] = useState<TrackResult>({});
  const [pending, start] = useTransition();
  return (
    <div className="wrap mt-6">
      <form noValidate className="max-w-3xl space-y-6" onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        start(async () => { try { setResult(await trackComplaint(form)); } catch { setResult({ message: msg("The connection was lost. Try again.") }); } });
      }}>
        <ErrorSummary errors={result.errors} message={result.message} />
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField name="reference" label={t("Reference number")} hint={t("For example: RLM-2026-ABC2345")} defaultValue={reference} error={result.errors?.reference} autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={20} />
          <TextField name="contact" label={t("Phone number or email")} hint={t("The one you gave on the report")} error={result.errors?.contact} autoComplete="tel" maxLength={160} />
        </div>
        <Button disabled={pending} className="min-w-44 max-sm:w-full">{pending ? t("Checking") : t("Check progress")}</Button>
      </form>
      {result.complaint ? <Progress complaint={result.complaint} /> : null}
    </div>
  );
}
