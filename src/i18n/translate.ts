import { Fragment, createElement, type ReactNode } from "react";

export type Messages = Record<string, string>;
export type Values = Record<string, string | number>;
type Tags = Record<string, (children: ReactNode) => ReactNode>;

/** Marks an English text that is translated somewhere else, so that `npm run i18n:check` finds it. */
export const msg = <T extends string>(text: T) => text;

const fill = (text: string, values?: Values) => (values ? text.replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all)) : text);

/**
 * The English sentence is the key. A sentence without a translation is shown in English, so a page never
 * breaks, and an English text that staff change stops using its old translation at once.
 */
export function createTranslator(messages: Messages) {
  const t = (text: string, values?: Values) => fill(messages[text] ?? text, values);

  /** For sentences with links: rich("Read the <a>policy</a>.", { a: (x) => <Link …>{x}</Link> }). */
  const rich = (text: string, tags: Tags, values?: Values): ReactNode => {
    const parts = t(text, values).split(/(<(\w+)>.*?<\/\2>)/g);
    // split() also returns the captured tag name after each match, so every third item is skipped.
    return parts.filter((_, i) => i % 3 !== 2).map((part, i) => {
      const match = /^<(\w+)>(.*)<\/\1>$/.exec(part);
      return createElement(Fragment, { key: i }, match && tags[match[1]] ? tags[match[1]](match[2]) : part);
    });
  };

  /**
   * Stored content. A long text is translated line by line, but only if every line has a translation,
   * so that a page never mixes two languages in one story.
   */
  const content = <T extends string | null | undefined>(text: T): T => {
    if (!text) return text;
    const whole = messages[text] ?? messages[text.trim()];
    if (whole !== undefined) return whole as T;
    if (!text.includes("\n") && !/^(## |- )/.test(text)) return text;
    const lines = linesOf(text);
    if (lines.some((l) => l.text && isWords(l.text) && messages[l.text] === undefined)) return text;
    return lines.map((l) => l.mark + (messages[l.text] ?? l.text)).join("\n") as T;
  };

  return { t, rich, content };
}
export type Translator = ReturnType<typeof createTranslator>;

/** The parts that a translation has to keep: {values} and <links>. */
export const marksOf = (text: string) => (text.match(/\{\w+\}|<\/?\w+>/g) ?? []).sort().join(" ");

const isWords = (text: string) => /\p{L}{2}/u.test(text);
/** Separates the "## " and "- " marks of the editor from the words that follow them. */
export const linesOf = (text: string) => text.replace(/\r/g, "").split("\n").map((line) => {
  const trimmed = line.trim(), mark = /^(## |- )/.exec(trimmed)?.[0] ?? "";
  return { mark, text: trimmed.slice(mark.length) };
});
/** The sentences of a stored text that need a translation. */
export const sentencesOf = (text: string) => linesOf(text).map((l) => l.text).filter(isWords);
