"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Panel, smallPrimary } from "@/components/admin/bits";
import { ErrorSummary, TextArea, TextField } from "@/components/ui/form";
import { saveSettings, type ActionResult } from "@/lib/admin/actions";

type Setting = { key: string; label: string; help: string | null; value: string; setting_group: string };

export function SettingsForm({ settings }: { settings: Setting[] }) {
  const router = useRouter();
  const [result, setResult] = useState<ActionResult>({});
  const [pending, start] = useTransition();
  const groups = [...new Set(settings.map((s) => s.setting_group))];
  return (
    <form method="post" noValidate className="grid max-w-4xl gap-6" onChange={() => { if (result.ok) setResult({}); }} onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); start(async () => { const r = await saveSettings(data); setResult(r); if (r.ok) router.refresh(); }); }}>
      <ErrorSummary errors={result.errors} message={result.ok ? undefined : result.message} />
      {groups.map((g) => <Panel key={g} title={g}><div className="grid gap-5 sm:grid-cols-2">{settings.filter((s) => s.setting_group === g).map((s) => {
        const long = ["hero_intro", "announcement", "address", "postal_address"].includes(s.key), props = { name: s.key, label: s.label, hint: s.help ?? undefined, defaultValue: s.value, error: result.errors?.[s.key], optional: s.key === "announcement" || s.key.endsWith("_url"), maxLength: 500 };
        return <div key={s.key} className={long || s.key === "hero_title" ? "sm:col-span-2" : ""}>{long ? <TextArea {...props} rows={2} className="min-h-20!" /> : <TextField {...props} />}</div>;
      })}</div></Panel>)}
      <div className="flex flex-wrap items-center gap-4"><button disabled={pending} className={smallPrimary}>{pending ? "Saving…" : "Save settings"}</button><p role="status" className="font-semibold text-success">{result.ok ? result.message ?? "The settings have been saved and the website is updated." : ""}</p></div>
    </form>
  );
}
