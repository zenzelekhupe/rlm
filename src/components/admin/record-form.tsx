"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { smallButton, smallPrimary } from "@/components/admin/bits";
import { ConfirmButton } from "@/components/admin/confirm";
import { uploadFile } from "@/components/admin/upload";
import { cx } from "@/components/ui";
import { ErrorSummary, Field, SelectField, TextArea, TextField } from "@/components/ui/form";
import { deleteRecord, saveRecord, type ActionResult } from "@/lib/admin/actions";
import type { AdminField } from "@/lib/admin/resources";

type Props = { resource: string; singular: string; id: string | null; fields: AdminField[]; values: Record<string, string>; departments: [string, string][]; folder?: string; mediaBase: string; canDelete: boolean };

function UploadField({ field, value, folder, mediaBase, error, onBusy }: { field: AdminField; value: string; folder: string; mediaBase: string; error?: string; onBusy: (busy: boolean) => void }) {
  const [path, setPath] = useState(value);
  const [name, setName] = useState("");
  const [progress, setProgress] = useState<number | null>(null);
  const [problem, setProblem] = useState<string>();
  const image = field.type === "image";
  const src = path.startsWith("/") ? path : `${mediaBase}/${path}`;
  async function pick(file?: File) {
    if (!file) return;
    setProblem(undefined); setProgress(0); onBusy(true);
    const result = await uploadFile(file, folder, setProgress);
    setProgress(null); onBusy(false);
    if (result.path) { setPath(result.path); setName(file.name); } else setProblem(result.error);
  }
  return (
    <Field name={field.name} label={field.label} hint={field.hint ?? (image ? "JPG, PNG or WebP, up to 8 MB. Landscape photos work best." : "PDF, up to 50 MB.")} error={error ?? problem} optional={!field.required}>
      <input type="hidden" name={field.name} value={path} />
      <div className="flex flex-wrap items-center gap-4 border border-line bg-mist p-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- preview of a file that was just uploaded */}
        {path && image ? <img src={src} alt="" className="h-24 w-36 object-cover" /> : null}
        {path && !image ? <span className="font-semibold">{name || "PDF attached"}</span> : null}
        <input id={field.name} type="file" accept={image ? "image/jpeg,image/png,image/webp" : "application/pdf"} aria-describedby={`${field.name}-hint`} onChange={(e) => pick(e.target.files?.[0])} className="min-w-0 max-w-full text-sm file:mr-3 file:min-h-10 file:cursor-pointer file:border file:border-solid file:border-navy-900 file:bg-white file:px-4 file:font-semibold" />
        {path ? <button type="button" className={smallButton} onClick={() => { setPath(""); setName(""); }}>Remove</button> : null}
        {progress !== null ? <span role="status" className="text-sm">Uploading, {progress}%</span> : null}
      </div>
    </Field>
  );
}

export function RecordForm({ resource, singular, id, fields, values, departments, folder, mediaBase, canDelete }: Props) {
  const router = useRouter();
  const [result, setResult] = useState<ActionResult>({});
  const [pending, start] = useTransition();
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const errors = result.errors ?? {};

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    start(async () => {
      const r = await saveRecord(resource, id, data);
      if (!r) return;
      setResult(r);
      if (r.ok) { setDirty(false); router.refresh(); }
    });
  }

  const render = (f: AdminField) => {
    const common = { name: f.name, label: f.label, hint: f.hint, error: errors[f.name], optional: !f.required };
    const value = values[f.name] ?? "";
    switch (f.type) {
      case "textarea": return <TextArea {...common} defaultValue={value} rows={f.max && f.max <= 600 ? 3 : 10} className={f.max && f.max <= 600 ? "min-h-20!" : ""} />;
      case "lines": case "units": case "links": return <TextArea {...common} defaultValue={value} rows={6} />;
      case "select": return <SelectField {...common} options={f.options!.some(([v]) => v === value) || !value ? f.options! : [[value, value], ...f.options!]} defaultValue={value} />;
      case "department": return <SelectField {...common} options={departments} placeholder="Not set" defaultValue={value} />;
      case "checkbox": return (
        <div className="flex min-h-[2.875rem] items-start gap-3 pt-2"><input id={f.name} name={f.name} type="checkbox" defaultChecked={value === "true"} aria-describedby={f.hint ? `${f.name}-hint` : undefined} className="mt-1 size-5 shrink-0 accent-navy-900" /><div><label htmlFor={f.name} className="font-semibold">{f.label}</label>{f.hint ? <p id={`${f.name}-hint`} className="text-sm text-muted">{f.hint}</p> : null}</div></div>
      );
      case "image": case "pdf": return <UploadField field={f} value={value} folder={folder!} mediaBase={mediaBase} error={errors[f.name]} onBusy={(b) => { setBusy(b); setDirty(true); }} />;
      default: return <TextField {...common} type={{ date: "date", datetime: "datetime-local", email: "email", url: "url", number: "text", text: "text" }[f.type]} inputMode={f.type === "number" ? "numeric" : undefined} defaultValue={value} />;
    }
  };
  const main = fields.filter((f) => !f.group), side = fields.filter((f) => f.group);
  const card = "border border-line bg-white p-5 sm:p-6";

  return (
    <form ref={form} method="post" onSubmit={submit} onChange={() => { setDirty(true); if (result.ok) setResult({}); }} noValidate className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="grid gap-6">
        <ErrorSummary errors={result.errors} message={result.ok ? undefined : result.message} />
        <div className={cx(card, "grid items-end gap-5 sm:grid-cols-2")}>{main.map((f) => <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}>{render(f)}</div>)}</div>
      </div>
      <div className={cx(card, "space-y-5 xl:sticky xl:top-6")}>
        {side.map((f) => <div key={f.name}>{render(f)}</div>)}
        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5 first:border-0 first:pt-0">
          <button disabled={pending || busy} className={smallPrimary}>{pending ? "Saving…" : busy ? "Uploading…" : id ? "Save changes" : `Create ${singular}`}</button>
          {id && canDelete ? <ConfirmButton label="Delete" title={`Delete this ${singular}?`} text="It is removed from the website and cannot be restored. Archive it instead if you may need it again." confirm={`Delete ${singular}`} action={() => { setDirty(false); return deleteRecord(resource, id); }} /> : null}
        </div>
        <p role="status" className="text-sm font-semibold text-success empty:hidden">{result.ok ? result.message ?? "Your changes have been saved." : ""}</p>
      </div>
    </form>
  );
}
