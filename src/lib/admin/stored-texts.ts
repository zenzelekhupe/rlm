import type { SupabaseClient } from "@supabase/supabase-js";
import { legalTables, translatedColumns, type TranslatedTable } from "@/i18n/columns";
import { sentencesOf } from "@/i18n/translate";
import type { Database } from "@/lib/database.types";

/** source: the text a translator works on. where: the table that holds it. legal: never shown in another language without approval. */
export type StoredText = { source: string; table: TranslatedTable; legal: boolean };

const PAGE = 1000;
const dated = /^Closing date shown on the official website: /;

/** Names of documents, links and officials inside a list are text too; addresses are not. */
function textsIn(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(textsIn);
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => (k === "name" || k === "note" || k === "label" ? textsIn(v) : []));
  return [];
}

/**
 * Every published text in the database that visitors read, once each. Ordinary content is split into the
 * sentences that are translated one by one. Legal text stays whole, so that it is approved as a whole.
 */
export async function getStoredTexts(db: SupabaseClient<Database>): Promise<StoredText[]> {
  const read = async (table: TranslatedTable) => {
    const columns = translatedColumns[table].filter((c) => c !== "departments"), rows: Record<string, unknown>[] = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await db.from(table).select(columns.join(", ")).range(from, from + PAGE - 1).order("id");
      if (error) throw new Error(error.message);
      rows.push(...(data as unknown as Record<string, unknown>[]));
      if (data.length < PAGE) break;
    }
    const legal = legalTables.includes(table);
    return rows.flatMap((row) => columns.flatMap((c) => textsIn(row[c]))).flatMap((text) => (legal ? [text.trim()] : sentencesOf(text)))
      .filter((source) => /\p{L}{2}/u.test(source) && !dated.test(source)).map((source) => ({ source, table, legal }));
  };
  const all = (await Promise.all((Object.keys(translatedColumns) as TranslatedTable[]).map(read))).flat();
  return [...new Map(all.map((x) => [x.source, x])).values()];
}
