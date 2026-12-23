"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Mail } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { cx } from "@/components/ui";
import { whatsappMark } from "../whatsapp-mark";

const marks = {
  facebook: "M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.300-.1-2.500-.1-2.500 0-4.100 1.500-4.100 4.200v2.400H7.400v3.200h2.800V21h3.300z",
  x: "M17.7 3h3.1l-6.8 7.7L22 21h-6.2l-4.900-6.400L5.300 21H2.200l7.200-8.300L1.800 3h6.400l4.400 5.800L17.700 3zm-1.100 16.200h1.700L7.300 4.700H5.400l11.200 14.500z",
};
const nothing = () => () => {};

/** Shares the address of the open page. Nothing is loaded from the social networks until someone presses a button. */
export function ShareBar({ title, address, className }: { title: string; address: string; className?: string }) {
  const { t } = useI18n();
  const url = useSyncExternalStore(nothing, () => location.origin + location.pathname, () => address);
  const [copied, setCopied] = useState<boolean | null>(null);
  const u = encodeURIComponent(url), words = encodeURIComponent(title);
  const button = "grid size-11 place-items-center border border-[#c9cfd8] text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white";
  const networks = [
    { label: "WhatsApp", href: `https://wa.me/?text=${words}%20${u}`, mark: whatsappMark },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, mark: marks.facebook },
    { label: "X", href: `https://x.com/intent/post?text=${words}&url=${u}`, mark: marks.x },
  ];
  async function copy() {
    try { await navigator.clipboard.writeText(url); setCopied(true); } catch { setCopied(false); }
  }
  return (
    <div className={cx("no-print flex flex-wrap items-center gap-x-4 gap-y-3", className)}>
      <p className="font-semibold">{t("Share this page")}</p>
      <ul className="flex flex-wrap gap-2">
        {networks.map((n) => <li key={n.label}><a href={n.href} target="_blank" rel="noreferrer" aria-label={t("Share on {network} (opens in a new tab)", { network: n.label })} className={button}><svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current"><path d={n.mark} /></svg></a></li>)}
        <li><a href={`mailto:?subject=${words}&body=${u}`} aria-label={t("Share by email")} className={button}><Mail aria-hidden className="size-5" /></a></li>
        <li><button type="button" aria-label={t("Copy the link")} onClick={copy} className={button}>{copied ? <Check aria-hidden className="size-5" /> : <Link2 aria-hidden className="size-5" />}</button></li>
      </ul>
      <p role="status" className="text-sm text-muted empty:hidden">{copied === null ? "" : copied ? t("The link has been copied.") : t("Copying is blocked in this browser. Copy the address at the top of the window.")}</p>
    </div>
  );
}
