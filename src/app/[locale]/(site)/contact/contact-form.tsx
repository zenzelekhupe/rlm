"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui";
import { ErrorSummary, SpamTrap, TextArea, TextField } from "@/components/ui/form";
import { useI18n } from "@/i18n/client";
import { msg } from "@/i18n/translate";
import { sendMessage } from "./actions";

export function ContactForm() {
  const { t } = useI18n();
  const [result, setResult] = useState<Awaited<ReturnType<typeof sendMessage>>>({});
  const [pending, start] = useTransition();
  const e = result.errors ?? {};
  if (result.sent) return <div role="status" className="border-l-4 border-success bg-success-soft p-7"><h3 className="text-2xl font-semibold">{t("Your message has been saved")}</h3><p className="mt-2">{t("Staff read messages during office hours. For a fault or complaint, use the report form instead, so that you get a reference number.")}</p></div>;
  return (
    <form noValidate className="relative space-y-6" onSubmit={(ev) => {
      ev.preventDefault();
      const form = new FormData(ev.currentTarget);
      start(async () => { try { setResult(await sendMessage(form)); } catch { setResult({ message: msg("The connection was lost. Try again.") }); } });
    }}>
      <ErrorSummary errors={result.errors} message={result.message} />
      <SpamTrap />
      <div className="grid gap-6 sm:grid-cols-2"><TextField name="full_name" label={t("Name and surname")} error={e.full_name} autoComplete="name" maxLength={120} /><TextField name="email" type="email" label={t("Email address")} error={e.email} autoComplete="email" maxLength={160} /></div>
      <div className="grid gap-6 sm:grid-cols-2"><TextField name="phone" type="tel" label={t("Phone number")} optional error={e.phone} autoComplete="tel" maxLength={20} /><TextField name="subject" label={t("Subject")} error={e.subject} maxLength={160} /></div>
      <TextArea name="message" label={t("Message")} error={e.message} maxLength={4000} rows={6} />
      <Button disabled={pending} className="min-w-44 max-sm:w-full">{pending ? t("Sending") : t("Send message")}</Button>
    </form>
  );
}
