"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Panel, smallButton, smallPrimary } from "@/components/admin/bits";
import { ConfirmButton } from "@/components/admin/confirm";
import { uploadFile } from "@/components/admin/upload";
import { Badge } from "@/components/ui";
import { TextField } from "@/components/ui/form";
import { addAttachment, addVersion, removeAttachment, restoreVersion, type ActionResult } from "@/lib/admin/actions";

const accept = "application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function FileForm({ folder, label, button, onUploaded, required }: { folder: string; label: string; button: string; required: boolean; onUploaded: (path: string, text: string) => Promise<ActionResult> }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [message, setMessage] = useState<string>();
  const [progress, setProgress] = useState<number>();
  const [pending, start] = useTransition();
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget), file = data.get("file") as File, text = String(data.get("text") ?? "").trim();
    if (!file?.size) return setMessage("Choose a file first.");
    if (required && !text) return setMessage("Give the file a title.");
    setMessage(undefined);
    start(async () => {
      const uploaded = await uploadFile(file, folder, setProgress);
      setProgress(undefined);
      const result = uploaded.path ? await onUploaded(uploaded.path, text) : { message: uploaded.error };
      if (result.message) return setMessage(result.message);
      form.current?.reset();
      router.refresh();
    });
  }
  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
      <div><label htmlFor="file" className="mb-1 block font-semibold">File</label><input id="file" name="file" type="file" accept={accept} className="field text-sm" /><p className="mt-1 text-sm text-muted">PDF, Word or Excel, up to 50 MB.</p></div>
      <TextField name="text" label={label} maxLength={200} optional={!required} />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2"><button disabled={pending} className={smallPrimary}>{pending ? (progress !== undefined && progress < 100 ? `Uploading, ${progress}%` : "Checking the file…") : button}</button>{message ? <p role="alert" className="font-semibold text-danger">{message}</p> : null}</div>
    </form>
  );
}

export function Attachments({ resource, id, folder, items }: { resource: string; id: string; folder: string; items: { id: string; title: string; detail: string }[] }) {
  const router = useRouter();
  return (
    <Panel title="Attachments" className="mt-6">
      {items.length ? <ul className="mb-5 divide-y divide-line">{items.map((a) => (
        <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0"><span><a href={`/files/attachment/${a.id}`} target="_blank" className="font-semibold underline underline-offset-4">{a.title}</a><span className="block text-sm text-muted">{a.detail}</span></span>
          <ConfirmButton label="Remove" title="Remove this attachment?" text={`“${a.title}” will no longer be available to the public. This cannot be undone.`} confirm="Remove attachment" action={async () => { const r = await removeAttachment(resource, a.id); router.refresh(); return r; }} /></li>
      ))}</ul> : <p className="mb-5 text-muted">No files have been attached yet.</p>}
      <FileForm folder={folder} label="Title shown to the public" button="Add attachment" required onUploaded={(path, text) => addAttachment(resource, id, path, text)} />
    </Panel>
  );
}

export function Versions({ id, items }: { id: string; items: { id: string; number: number; current: boolean; detail: string; note: string | null; href: string | null }[] }) {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const [pending, start] = useTransition();
  return (
    <Panel title="File and versions" className="mt-6">
      {items.length ? <ul className="mb-5 divide-y divide-line">{items.map((v) => (
        <li key={v.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0">
          <span><span className="flex flex-wrap items-center gap-3">{v.href ? <a href={v.href} target="_blank" className="font-semibold underline underline-offset-4">Version {v.number}</a> : <strong className="font-semibold">Version {v.number}</strong>}{v.current ? <Badge tone="success">Current</Badge> : null}</span><span className="block text-sm text-muted">{v.detail}{v.note ? `. ${v.note}` : ""}</span></span>
          {v.current ? null : <button type="button" disabled={pending} className={smallButton} onClick={() => start(async () => { const r = await restoreVersion(v.id); setError(r.message); router.refresh(); })}>Make current</button>}
        </li>
      ))}</ul> : <p className="mb-5 text-muted">No file has been added yet. The document has no download until you add one.</p>}
      {error ? <p role="alert" className="mb-4 font-semibold text-danger">{error}</p> : null}
      <FileForm folder="library" label="What changed" button={items.length ? "Add new version" : "Add file"} required={false} onUploaded={(path, text) => addVersion(id, path, text)} />
    </Panel>
  );
}
