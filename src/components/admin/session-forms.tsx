"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui";
import { ErrorSummary, TextField } from "@/components/ui/form";
import type { ActionResult } from "@/lib/admin/actions";
import { changePassword, signIn } from "@/lib/admin/session";

function useAction(action: (form: FormData) => Promise<ActionResult>) {
  const [result, setResult] = useState<ActionResult>({});
  const [pending, start] = useTransition();
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    start(async () => { const r = await action(form); if (r) setResult(r); });
  };
  return { result, pending, onSubmit };
}

export function LoginForm({ next }: { next: string }) {
  const { result, pending, onSubmit } = useAction(signIn);
  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-5">
      <ErrorSummary errors={result.errors} message={result.message} />
      <input type="hidden" name="next" value={next} />
      <TextField name="email" label="Email address" type="email" autoComplete="username" error={result.errors?.email} />
      <TextField name="password" label="Password" type="password" autoComplete="current-password" error={result.errors?.password} />
      <Button disabled={pending} className="w-full">{pending ? "Signing in…" : "Sign in"}</Button>
    </form>
  );
}

export function PasswordForm() {
  const { result, pending, onSubmit } = useAction(changePassword);
  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-5">
      <ErrorSummary errors={result.errors} message={result.message} />
      <TextField name="current" label="Current password" type="password" autoComplete="current-password" error={result.errors?.current} />
      <TextField name="new" label="New password" hint="At least 12 characters with a small letter, a capital letter and a number." type="password" autoComplete="new-password" error={result.errors?.new} />
      <TextField name="again" label="New password again" type="password" autoComplete="new-password" error={result.errors?.again} />
      <Button disabled={pending} className="w-full">{pending ? "Saving…" : "Change password"}</Button>
    </form>
  );
}
