"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, Link2, Mail } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { cx } from "@/components/ui";

const marks = {
  whatsapp: "M12 2.2a9.7 9.7 0 0 0-8.3 14.7L2.3 21.8l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-3-.4-4.200-1.200l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.900zm4.400-6c-.2-.1-1.400-.7-1.600-.8-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1a6.500 6.500 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300.1-.1 0-.3 0-.4l-.7-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.300-.9.900-.9 2.200s1 2.500 1.100 2.700c.1.200 1.900 2.900 4.600 4 1.700.700 2.400.800 3.200.700.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.1-1.200 0-.1-.2-.2-.4-.3z",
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
    { label: "WhatsApp", href: `https://wa.me/?text=${words}%20${u}`, mark: marks.whatsapp },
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
