"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cx } from "@/components/ui";
import { useI18n } from "@/i18n/client";

/** Copies a number. The label is already translated and says what is copied, for screen readers. */
export function CopyButton({ value, label, className }: { value: string; label: string; className?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState<boolean | null>(null);
  async function copy() {
    try { await navigator.clipboard.writeText(value); setCopied(true); } catch { setCopied(false); }
  }
  return (
    <>
      <button type="button" aria-label={label} onClick={copy} onBlur={() => setCopied(null)} className={cx("no-print inline-flex min-h-11 items-center gap-2 rounded-xs px-4 font-semibold transition-colors", className)}>
        {copied ? <Check aria-hidden className="size-5" /> : <Copy aria-hidden className="size-5" />}{copied ? t("Copied") : t("Copy")}
      </button>
      <span role="status" className={copied === false ? "basis-full text-sm" : "sr-only"}>{copied === null ? "" : copied ? t("Copied") : t("Copying is blocked in this browser. Select the number to copy it.")}</span>
    </>
  );
}
