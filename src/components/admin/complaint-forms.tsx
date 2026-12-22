"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { smallPrimary } from "@/components/admin/bits";
import { ConfirmButton } from "@/components/admin/confirm";
import { ErrorSummary, SelectField, TextArea } from "@/components/ui/form";
import type { ActionResult } from "@/lib/admin/actions";
import { addNote, deleteComplaint, deleteMessage, setMessageHandled, updateComplaint } from "@/lib/admin/complaint-actions";
import { complaintPriorities, complaintStatuses } from "@/lib/labels";

type Current = { status: string; priority: string; department_id: string; assigned_to: string; resolution_details: string };
type Person = { id: string; name: string; department: string | null };

export function ComplaintForm({ id, current, departments, people, suggestion, lockDepartment }: { id: string; current: Current; departments: [string, string][]; people: Person[]; suggestion?: string; lockDepartment: boolean }) {
  const router = useRouter();
  const [result, setResult] = useState<ActionResult>({});
  const [pending, start] = useTransition();
  const [status, setStatus] = useState(current.status);
  const [department, setDepartment] = useState(current.department_id);
  const errors = result.errors ?? {};
  const steps = Object.keys(complaintStatuses), at = steps.indexOf(current.status);
  // Mirrors the database rules: forward only, close after resolving, or reopen.
  const allowed = steps.filter((s, i) => i >= at || (at >= 4 && s === "in_progress")).filter((s) => s !== "closed" || at >= 4);
  const eligible = people.filter((p) => !p.department || p.department === department);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (lockDepartment) form.set("department_id", current.department_id);
    start(async () => { const r = await updateComplaint(id, form); setResult(r); if (r.ok) router.refresh(); });
  }
  return (
    <form method="post" onSubmit={submit} noValidate className="space-y-5" onChange={() => { if (result.ok) setResult({}); }}>
      <ErrorSummary errors={result.errors} message={result.message} />
      <SelectField name="status" label="Status" options={allowed.map((s) => [s, complaintStatuses[s as "submitted"]])} value={status} onChange={(e) => setStatus(e.target.value)} error={errors.status} />
      <SelectField name="department_id" label="Department" optional={!["assigned", "in_progress"].includes(status)} hint={suggestion ? `Usually handled by ${suggestion}.` : undefined} options={departments} placeholder="Not set" value={department} disabled={lockDepartment} onChange={(e) => setDepartment(e.target.value)} error={errors.department_id} />
      <SelectField name="assigned_to" label="Responsible person" optional options={eligible.map((p) => [p.id, p.name])} placeholder="Nobody yet" defaultValue={current.assigned_to} />
      <SelectField name="priority" label="Priority" options={Object.entries(complaintPriorities)} defaultValue={current.priority} />
      {status !== current.status ? <TextArea name="public_message" label="Message to the resident" optional rows={3} className="min-h-24!" hint="Shown on the public tracking page. Do not include personal details." error={errors.public_message} /> : null}
      {["resolved", "closed"].includes(status) ? <TextArea name="resolution_details" label="How it was resolved" rows={3} className="min-h-24!" hint="Shown to the resident." defaultValue={current.resolution_details} error={errors.resolution_details} /> : <input type="hidden" name="resolution_details" value={current.resolution_details} />}
      <div className="flex flex-wrap items-center gap-4"><button disabled={pending} className={smallPrimary}>{pending ? "Saving…" : "Save update"}</button><p role="status" className="text-sm font-semibold text-success">{result.ok ? "The complaint has been updated." : ""}</p></div>
    </form>
  );
}

export function NoteForm({ id }: { id: string }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState<ActionResult>({});
  const [pending, start] = useTransition();
  return (
    <form ref={form} method="post" noValidate className="space-y-3" onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); start(async () => { const r = await addNote(id, data); setResult(r); if (r.ok) { form.current?.reset(); router.refresh(); } }); }}>
      <TextArea name="body" label="Add an internal note" hint="Only staff who can open this complaint see it. Residents never do." rows={3} className="min-h-24!" error={result.errors?.body ?? result.message} />
      <button disabled={pending} className={smallPrimary}>{pending ? "Saving…" : "Add note"}</button>
    </form>
  );
}

export const DeleteComplaint = ({ id, reference }: { id: string; reference: string }) => (
  <ConfirmButton label="Delete complaint" title={`Delete ${reference}?`} text="The complaint, its photos, notes and history are erased permanently. Use this only for spam or for an approved request to delete personal information." confirm="Delete permanently" action={() => deleteComplaint(id)} />
);

export function MessageActions({ id, handled, canDelete }: { id: string; handled: boolean; canDelete: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string>();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" disabled={pending} className={smallPrimary} onClick={() => start(async () => { const r = await setMessageHandled(id, !handled); setError(r.message); router.refresh(); })}>{pending ? "Saving…" : handled ? "Mark as waiting" : "Mark as handled"}</button>
      {canDelete ? <ConfirmButton label="Delete" title="Delete this message?" text="The message and the sender's contact details are erased permanently." confirm="Delete message" action={async () => { const r = await deleteMessage(id); router.refresh(); return r; }} /> : null}
      {error ? <p role="alert" className="text-sm font-semibold text-danger">{error}</p> : null}
    </div>
  );
}
