"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import Link from "@/i18n/link";
import { Accessibility } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { msg } from "@/i18n/translate";
import { useDismiss } from "./use-dismiss";

const textSizes = [["", msg("Standard")], ["large", msg("Large")], ["larger", msg("Larger")]] as const;

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const read = (key: "text" | "contrast") => () => document.documentElement.dataset[key] ?? "";
const empty = () => "";

function save(key: "text" | "contrast", value: string) {
  if (value) document.documentElement.dataset[key] = value;
  else delete document.documentElement.dataset[key];
  try { localStorage.setItem(`rlm-${key}`, value); } catch { /* storage may be blocked */ }
  listeners.forEach((fn) => fn());
}

export function DisplayOptions({ idPrefix }: { idPrefix: string }) {
  const { t } = useI18n();
  const text = useSyncExternalStore(subscribe, read("text"), empty);
  const contrast = useSyncExternalStore(subscribe, read("contrast"), empty);
  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">{t("Text size")}</legend>
        <div className="grid grid-cols-3 border border-navy-900">
          {textSizes.map(([value, label]) => (
            <label key={label} className="cursor-pointer border-navy-900 py-2 text-center text-sm font-medium not-first:border-l has-checked:bg-navy-900 has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-gold-500">
              <input type="radio" name={`${idPrefix}-text`} className="sr-only" checked={text === value} onChange={() => save("text", value)} />{t(label)}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
        <input type="checkbox" className="size-5 accent-navy-900" checked={contrast === "high"} onChange={(e) => save("contrast", e.target.checked ? "high" : "")} />
        {t("Higher contrast and underlined links")}
      </label>
      <Link href="/accessibility" className="text-link text-sm">{t("Accessibility information")}</Link>
    </div>
  );
}

export function AccessibilityMenu() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback((focus: boolean) => { setOpen(false); if (focus) button.current?.focus(); }, []);
  useDismiss(root, open, close);
  return (
    <div ref={root} className="relative">
      <button ref={button} type="button" aria-expanded={open} aria-controls="display-options" onClick={() => setOpen(!open)} className="flex h-9 items-center gap-2 px-2 hover:text-gold-400">
        <Accessibility aria-hidden className="size-4" />{t("Accessibility")}
      </button>
      <div id="display-options" data-origin="top-right" className={`t-dropdown absolute right-0 top-full z-10 mt-1 w-80 bg-white p-5 text-ink shadow-xl ring-1 ring-line ${open ? "is-open" : ""}`}>
        <DisplayOptions idPrefix="desktop" />
      </div>
    </div>
  );
}
