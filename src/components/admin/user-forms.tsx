"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Panel, smallButton, smallPrimary } from "@/components/admin/bits";
import { Badge } from "@/components/ui";
import { ErrorSummary, SelectField, TextField } from "@/components/ui/form";
import { createUser, resetPassword, updateUser, type UserResult } from "@/lib/admin/user-actions";
import { roles } from "@/lib/labels";

type Member = { id: string; full_name: string; email: string; role: string; department_id: string | null; is_active: boolean; must_change_password: boolean; last: string };
const roleOptions = Object.entries(roles) as [string, string][];

function TemporaryPassword({ email, password }: { email: string; password: string }) {
  return (
    <div role="status" className="border-l-4 border-gold-500 bg-gold-100 px-5 py-4">
      <p className="font-semibold">Temporary password for {email}</p>
      <p className="mt-1"><code data-testid="temporary-password" className="select-all break-all font-mono text-xl">{password}</code></p>
      <p className="mt-2 text-sm">Give it to the person in a safe way. It is shown only once, and they must choose their own password when they sign in.</p>
    </div>
  );
}

export function NewUser({ departments }: { departments: [string, string][] }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState<UserResult>({});
  const [pending, start] = useTransition();
  const e = result.errors ?? {};
  return (
    <Panel title="Add a staff member">
      <form ref={form} method="post" noValidate className="space-y-4" onSubmit={(ev) => { ev.preventDefault(); const data = new FormData(ev.currentTarget); start(async () => { const r = await createUser(data); setResult(r); if (r.ok) { form.current?.reset(); router.refresh(); } }); }}>
        <ErrorSummary errors={result.errors} message={result.message} />
        {result.password ? <TemporaryPassword email={result.email!} password={result.password} /> : null}
        <TextField name="full_name" label="Name" error={e.full_name} autoComplete="off" />
        <TextField name="email" label="Email address" type="email" error={e.email} autoComplete="off" />
        <SelectField name="role" label="Role" options={roleOptions} placeholder="Choose a role" error={e.role} />
        <SelectField name="department_id" label="Department" optional hint="Needed for a Department Manager." options={departments} placeholder="Not set" error={e.department_id} />
        <button disabled={pending} className={smallPrimary}>{pending ? "Creating…" : "Create account"}</button>
      </form>
    </Panel>
  );
}

export function UserRow({ user, departments, canWrite, self }: { user: Member; departments: [string, string][]; canWrite: boolean; self: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<UserResult>({});
  const [pending, start] = useTransition();
  const e = result.errors ?? {}, id = user.id.slice(0, 8);
  return (
    <li className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0"><p className="flex flex-wrap items-center gap-2"><strong className="font-semibold">{user.full_name}</strong>{user.is_active ? null : <Badge tone="danger">Switched off</Badge>}{user.must_change_password && user.is_active ? <Badge tone="gold">Temporary password</Badge> : null}</p><p className="break-all text-sm text-muted">{user.email}</p><p className="mt-1">{roles[user.role as "super_admin"]}{user.department_id ? `, ${departments.find(([d]) => d === user.department_id)?.[1]}` : ""}</p><p className="text-sm text-muted">{user.last}</p></div>
        {canWrite ? <div className="flex flex-wrap gap-2"><button type="button" className={smallButton} aria-expanded={open} aria-controls={`edit-${id}`} onClick={() => setOpen(!open)}>{open ? "Close" : "Edit"}<span className="sr-only"> {user.full_name}</span></button>{self ? null : <button type="button" disabled={pending} className={smallButton} onClick={() => start(async () => { const r = await resetPassword(user.id); setResult(r); router.refresh(); })}>Reset password<span className="sr-only"> for {user.full_name}</span></button>}</div> : null}
      </div>
      {result.password ? <div className="mt-4"><TemporaryPassword email={result.email!} password={result.password} /></div> : null}
      {result.message && !open ? <p role="alert" className="mt-3 font-semibold text-danger">{result.message}</p> : null}
      {open ? (
        <form id={`edit-${id}`} method="post" noValidate className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-2" onSubmit={(ev) => { ev.preventDefault(); const form = new FormData(ev.currentTarget), data = new FormData(); for (const [k, v] of form) data.set(k.replace(`-${id}`, ""), v); start(async () => { const r = await updateUser(user.id, data); setResult(r); if (r.ok) { setOpen(false); router.refresh(); } }); }}>
          {result.errors || result.message ? <div className="sm:col-span-2"><ErrorSummary message={result.message ?? Object.values(e)[0]} /></div> : null}
          <TextField name={`full_name-${id}`} label="Name" defaultValue={user.full_name} />
          <SelectField name={`role-${id}`} label="Role" options={roleOptions} defaultValue={user.role} />
          <SelectField name={`department_id-${id}`} label="Department" optional options={departments} placeholder="Not set" defaultValue={user.department_id ?? ""} />
          <div className="flex items-center gap-3 sm:pt-7"><input id={`is_active-${id}`} name={`is_active-${id}`} type="checkbox" defaultChecked={user.is_active} className="size-5 accent-navy-900" /><label htmlFor={`is_active-${id}`} className="font-semibold">This person may sign in</label></div>
          <div className="sm:col-span-2"><button disabled={pending} className={smallPrimary}>{pending ? "Saving…" : "Save changes"}</button></div>
        </form>
      ) : null}
    </li>
  );
}
