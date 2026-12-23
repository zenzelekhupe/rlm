"use client";
import { useEffect } from "react";
import { Button, PageHeader } from "@/components/ui";
import { useI18n } from "@/i18n/client";
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useI18n();
  useEffect(() => { console.error(error); }, [error]);
  return <><PageHeader title={t("This page could not be loaded")} intro={t("The information is temporarily unavailable. For urgent matters, phone the switchboard on 014 590 3111.")} /><div className="wrap mt-6"><Button onClick={reset}>{t("Try again")}</Button>{error.digest ? <p className="mt-4 text-sm text-muted">{t("Error reference: {code}", { code: error.digest })}</p> : null}</div></>;
}
