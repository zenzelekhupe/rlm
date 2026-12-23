import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import * as labels from "@/lib/labels";
import { sentencesOf } from "@/i18n/translate";

const src = join(import.meta.dirname, "../src");
const staff = /^(app\/admin|components\/admin|lib\/admin)\//;
/** Files whose texts reach the browser. Their translations have to be in interface.json. */
const inBrowser = (file: string, code: string) => code.startsWith('"use client"') || /^(components\/ui\/|components\/site\/filters|content\/(?!file-photos|municipal-photos)|lib\/validation|i18n\/(?!server))|\/actions\.ts$/.test(file);

/** Label lists that the public website shows. */
const browserLabels = ["complaintCategories", "complaintStatuses", "complaintStatusHelp"] as const;
const pageLabels = [
  "documentCategories", "facilityKinds", "facilityStatuses", "serviceGroups", "contactTopics", "listingKinds", "photoAlbums", "tenderStatuses",
  "alertSeverities", "alertServices", "projectSectors", "projectProgress", "eventKinds", "searchKinds",
] as const;

/** Collects every fixed English text of the public website: t("…"), rich("…"), msg("…"), page titles and label lists. */
export function websiteTexts() {
  const found = new Map<string, { browser: boolean; file: string }>();
  const add = (text: string, file: string, browser: boolean) => {
    for (const line of text.includes("\n") ? sentencesOf(text) : [text]) found.set(line, { file: found.get(line)?.file ?? file, browser: browser || Boolean(found.get(line)?.browser) });
  };
  for (const entry of readdirSync(src, { recursive: true }) as string[]) {
    const file = entry.replaceAll("\\", "/");
    if (!/\.tsx?$/.test(file) || staff.test(file)) continue;
    const code = readFileSync(join(src, file), "utf8"), browser = inBrowser(file, code);
    const visit = (node: ts.Node) => {
      if (ts.isCallExpression(node) && ["t", "rich", "msg", "pageMetadata"].includes(node.expression.getText())) {
        for (const a of node.arguments.slice(0, node.expression.getText() === "pageMetadata" ? 2 : 1)) if (ts.isStringLiteralLike(a)) add(a.text, file, browser);
      }
      if (ts.isJsxAttribute(node) && node.initializer && ts.isStringLiteral(node.initializer)) {
        const tag = node.parent.parent.tagName.getText(), name = node.name.getText();
        if ((tag === "T" && name === "text") || (tag === "LabelledNav" && name === "label")) add(node.initializer.text, file, true);
      }
      ts.forEachChild(node, visit);
    };
    visit(ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX));
  }
  for (const name of [...browserLabels, ...pageLabels]) for (const text of Object.values(labels[name])) add(text, "lib/labels.ts", (browserLabels as readonly string[]).includes(name));
  for (const { label } of labels.newsCategories) add(label, "lib/labels.ts", true);
  return found;
}
