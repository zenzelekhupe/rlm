"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { languageOf, languages, localePath, splitLocale } from "@/i18n/config";
import { useDismiss } from "./use-dismiss";

// Changing the language replaces the page, so the button that had the focus gets it back afterwards.
let refocus: string | null = null;

/** Links to the same page in the other languages. They also work without JavaScript. */
export function LanguageLinks({ className, linkClass, onChoose }: { className?: string; linkClass: (active: boolean) => string; onChoose?: () => void }) {
  const { locale } = useI18n();
  const router = useRouter();
  const { path } = splitLocale(usePathname());
  return (
    <ul className={className}>
      {languages.map((l) => (
        <li key={l.code}>
          <NextLink href={localePath(l.code, path)} hrefLang={l.htmlLang} lang={l.htmlLang} prefetch={false} aria-current={l.code === locale ? "true" : undefined} className={linkClass(l.code === locale)}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onChoose?.();
              // Filters and the place on the page stay the same.
              if (l.code !== locale) router.push(localePath(l.code, path) + location.search + location.hash, { scroll: false });
            }}>
            {l.name}{l.code === locale ? <Check aria-hidden className="size-4" /> : null}
          </NextLink>
        </li>
      ))}
    </ul>
  );
}

export function LanguageMenu({ id, compact }: { id: string; compact?: boolean }) {
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback((focus: boolean) => { setOpen(false); if (focus) button.current?.focus(); }, []);
  useDismiss(root, open, close);
  useEffect(() => { if (refocus === id) { refocus = null; button.current?.focus({ preventScroll: true }); } }, [id]);
  const name = languageOf(locale).name;
  return (
    <div ref={root} className="relative">
      <button ref={button} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
        className={compact ? "flex h-11 items-center gap-1 px-1.5 font-semibold hover:text-gold-700" : "flex h-9 items-center gap-2 px-2 font-semibold hover:text-gold-400"}>
        <Globe aria-hidden className={compact ? "size-5" : "size-4 text-gold-400"} />
        <span className="sr-only">{t("Language: {name}", { name })}</span>
        <span aria-hidden>{compact ? <><span className="max-sm:hidden">{name}</span><span className="uppercase sm:hidden">{locale}</span></> : name}</span>
        <ChevronDown aria-hidden className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={id} data-origin="top-right" className={`t-dropdown absolute right-0 top-full z-20 w-52 border-t-[3px] border-gold-500 bg-white py-2 text-base text-ink shadow-xl ring-1 ring-line ${open ? "is-open" : ""}`}>
        <LanguageLinks onChoose={() => { refocus = id; setOpen(false); }}
          linkClass={(active) => `flex min-h-11 items-center justify-between px-5 font-medium hover:bg-navy-900 hover:text-white ${active ? "bg-navy-100 font-semibold" : ""}`} />
      </div>
    </div>
  );
}
