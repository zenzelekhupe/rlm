"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { smallButton, smallPrimary } from "@/components/admin/bits";
import { Badge } from "@/components/ui";
import type { ActionResult } from "@/lib/admin/actions";
import { removeTranslation, saveTranslation } from "@/lib/admin/translation-actions";

export type TranslationItem = { source: string; text: string; state: "approved" | "machine" | "missing"; approvedId?: string; legal: boolean; where: string };

const badges = { approved: ["success", "Approved"], machine: ["gold", "Not checked yet"], missing: ["neutral", "Shown in English"] } as const;

export function TranslationForm({ item, locale, lang, language, canWrite }: { item: TranslationItem; locale: string; lang: string; language: string; canWrite: boolean }) {
  const router = useRouter(), id = useId();
  const [result, setResult] = useState<ActionResult>({});
  const [pending, start] = useTransition();
  const run = (action: () => Promise<ActionResult>) => start(async () => { const r = await action(); setResult(r); if (r.ok) router.refresh(); });
  const [tone, label] = badges[item.state], rows = Math.min(14, Math.max(2, Math.ceil(item.source.length / 60) + item.source.split("\n").length - 1));
  const { errors } = result;
  return (
    <form method="post" noValidate className="grid gap-x-8 gap-y-4 p-5 lg:grid-cols-2" onChange={() => { if (result.ok) setResult({}); }} onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); run(() => saveTranslation(data)); }}>
      <input type="hidden" name="locale" value={locale} /><input type="hidden" name="source" value={item.source} />
      <div>
        <p className="flex flex-wrap items-center gap-2 text-sm text-muted">English, {item.where}{item.legal ? <Badge tone="navy">Official text</Badge> : null}</p>
        <p className="mt-1.5 whitespace-pre-line break-words">{item.source}</p>
      </div>
      <div>
        <label htmlFor={`${id}t`} className="flex flex-wrap items-center gap-2 text-sm font-semibold">{language}<Badge tone={tone}>{label}</Badge></label>
        <textarea id={`${id}t`} name="text" lang={lang} rows={rows} defaultValue={item.text} readOnly={!canWrite} aria-invalid={errors?.text ? true : undefined} aria-describedby={errors?.text ? `${id}e` : undefined} className="field mt-1.5 min-h-0!" />
        {errors?.text ? <p id={`${id}e`} className="mt-1 font-semibold text-danger">{errors.text}</p> : null}
        {canWrite ? (
          <>
            <label className="mt-2 flex items-start gap-2.5 text-[0.9375rem]"><input type="checkbox" name="checked" aria-describedby={errors?.checked ? `${id}c` : undefined} className="mt-1 size-4 shrink-0 accent-navy-900" />A fluent {language} speaker has checked this translation{item.legal ? ", and the municipality approves it as official text" : ""}</label>
            {errors?.checked ? <p id={`${id}c`} className="mt-1 font-semibold text-danger">{errors.checked}</p> : null}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button disabled={pending} className={smallPrimary}>{pending ? "Saving…" : "Approve and publish"}</button>
              {item.approvedId ? <button type="button" disabled={pending} onClick={() => run(() => removeTranslation(item.approvedId!))} className={smallButton}>Withdraw approval</button> : null}
              <p role={result.message ? "alert" : "status"} className={result.message ? "font-semibold text-danger" : "font-semibold text-success"}>{result.message ?? (result.ok ? "Saved. The website is updated." : "")}</p>
            </div>
          </>
        ) : null}
      </div>
    </form>
  );
}
