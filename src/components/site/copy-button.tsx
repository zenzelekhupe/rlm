"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cx } from "@/components/ui";
import { useI18n } from "@/i18n/client";

/** Copies a number. The label is already translated and says what is copied, for screen readers. */
export function CopyButton({ value, label, className }: { value: string; label: string; className?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState<boolean | null>(null);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 4000);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copy() {
    try { await navigator.clipboard.writeText(value); setCopied(true); } catch { setCopied(false); }
  }
  return (
    <>
      <button type="button" aria-label={label} onClick={copy} className={cx("no-print inline-flex min-h-11 items-center gap-2 rounded-xs px-4 font-semibold transition-colors", className)}>
        {copied ? <Check aria-hidden className="size-5" /> : <Copy aria-hidden className="size-5" />}
        {/* Both words keep their place, so that the button never changes size and moves the next button away from a finger. */}
        <span className="grid text-left">{[t("Copy"), t("Copied")].map((word, i) => <span key={i} className={cx("col-start-1 row-start-1", Boolean(copied) !== Boolean(i) && "invisible")}>{word}</span>)}</span>
      </button>
      <span role="status" className={copied === false ? "basis-full text-sm" : "sr-only"}>{copied === null ? "" : copied ? t("Copied") : t("Copying is blocked in this browser. Select the number to copy it.")}</span>
    </>
  );
}
