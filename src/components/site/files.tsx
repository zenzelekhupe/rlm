"use client";

import { useState } from "react";
import { Download, Eye, FileSpreadsheet, FileText } from "lucide-react";
import { formatBytes } from "@/lib/format";
import { useI18n } from "@/i18n/client";

export type FileInfo = { href: string; title: string; mime: string | null; size: number | null; external: boolean };
const kind = (mime: string | null) => (mime?.includes("spreadsheet") ? "Excel" : mime?.includes("wordprocessing") ? "Word" : "PDF");

export function FileLink({ file }: { file: FileInfo }) {
  const { t } = useI18n();
  const Icon = kind(file.mime) === "Excel" ? FileSpreadsheet : FileText;
  return (
    <a href={file.href} target={file.external ? "_blank" : undefined} rel={file.external ? "noreferrer" : undefined} className="group flex items-center gap-4 border border-line px-5 py-4 transition-colors hover:border-navy-900 hover:bg-mist">
      <Icon aria-hidden strokeWidth={1.5} className="size-7 shrink-0 text-gold-700" />
      <span className="min-w-0 flex-1"><span className="block font-semibold leading-snug group-hover:underline">{file.title}</span><span className="text-sm text-muted">{[kind(file.mime), formatBytes(file.size), file.external ? t("on rustenburg.gov.za") : null].filter(Boolean).join(", ")}</span></span>
      <Download aria-hidden className="size-5 shrink-0" /><span className="sr-only">{t("Download")}</span>
    </a>
  );
}

/** Loads the PDF only when asked, because some council documents are larger than 30 MB. */
export function PdfPreview({ src, title, size }: { src: string; title: string; size: number | null }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  if (open) return <iframe src={src} title={t("Preview of {title}", { title })} className="h-[80vh] min-h-[32rem] w-full border border-line bg-mist" />;
  return (
    <div className="grid min-h-72 place-items-center border border-line bg-mist p-8 text-center">
      <div>
        <FileText aria-hidden strokeWidth={1.25} className="mx-auto size-14 text-navy-800" />
        <button type="button" onClick={() => setOpen(true)} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xs bg-navy-900 px-6 font-semibold text-white hover:bg-navy-800"><Eye aria-hidden className="size-5" />{t("Show preview")}</button>
        <p className="mt-3 text-sm text-muted">{size ? t("This loads {size}.", { size: formatBytes(size)! }) : t("This loads the full document.")} {t("If nothing appears, use the download link.")}</p>
      </div>
    </div>
  );
}
