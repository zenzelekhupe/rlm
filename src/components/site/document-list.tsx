import Link from "@/i18n/link";
import { FileText } from "lucide-react";
import type { Tables } from "@/lib/database.types";
import { formatBytes } from "@/lib/format";
import { documentCategories } from "@/lib/labels";
import { getI18n } from "@/i18n/server";

export const documentSelect = "id, slug, title, description, category, financial_year, published_on, document_versions(id, version, size_bytes, external_url, is_current)";
export type DocumentRow = Pick<Tables<"documents">, "id" | "slug" | "title" | "description" | "category" | "financial_year" | "published_on"> & {
  document_versions: Pick<Tables<"document_versions">, "id" | "version" | "size_bytes" | "external_url" | "is_current">[];
};

export async function DocumentList({ documents, heading: H = "h2" }: { documents: DocumentRow[]; heading?: "h2" | "h3" }) {
  const { t, content, langOf, formatDate } = await getI18n();
  return (
    <ul className="divide-y divide-line border-y-2 border-navy-900">
      {documents.map((d) => {
        const file = d.document_versions.find((v) => v.is_current);
        return (
          <li key={d.id} className="grid items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[auto_1fr_auto]">
            <FileText aria-hidden strokeWidth={1.25} className="hidden size-9 text-gold-700 sm:block" />
            <div>
              <H className="text-lg font-semibold leading-snug"><Link href={`/documents/${d.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 hover:underline" lang={langOf(d.title)}>{d.title}</Link></H>
              {d.description ? <p className="text-muted">{content(d.description)}</p> : null}
              <p className="mt-1 flex flex-wrap gap-x-4 text-sm text-muted"><span>{t(documentCategories[d.category])}</span>{d.financial_year ? <span>{d.financial_year}</span> : null}{d.published_on ? <span>{formatDate(d.published_on)}</span> : null}{file?.size_bytes ? <span>{formatBytes(file.size_bytes)}</span> : null}</p>
            </div>
            {file ? <a href={`/files/document/${file.id}`} target={file.external_url ? "_blank" : undefined} rel="noreferrer" className="text-link justify-self-start">{t("Download")}<span className="sr-only" lang={langOf(d.title)}> {d.title}</span></a> : null}
          </li>
        );
      })}
    </ul>
  );
}
