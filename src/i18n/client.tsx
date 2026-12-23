"use client";

import NextLink from "next/link";
import { createContext, useContext, useLayoutEffect, useMemo, type ComponentProps, type ReactNode } from "react";
import { formatters } from "@/lib/format";
import { defaultLocale, LOCALE_COOKIE, localePath, type Locale } from "./config";
import { createTranslator, type Messages, type Values } from "./translate";

type I18n = { locale: Locale; localised: boolean; messages: Messages };
/** Without a provider, as in the staff administration, everything stays in English. */
const Context = createContext<I18n>({ locale: defaultLocale, localised: false, messages: {} });

export function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children: ReactNode }) {
  const value = useMemo(() => ({ locale, messages, localised: true }), [locale, messages]);
  // Remembers the language of the page that is open. src/proxy.ts does the same for pages opened without JavaScript.
  useLayoutEffect(() => {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax${location.protocol === "https:" ? "; secure" : ""}`;
  }, [locale]);
  // A change of language replaces the html element, and with it the text size and contrast that the visitor chose.
  useLayoutEffect(() => {
    const root = document.documentElement.dataset;
    try {
      const text = localStorage.getItem("rlm-text"), contrast = localStorage.getItem("rlm-contrast");
      if (text) root.text = text;
      if (contrast) root.contrast = contrast;
    } catch { /* storage may be blocked */ }
  }, [locale]);
  return <Context value={value}>{children}</Context>;
}

export function useI18n() {
  const { locale, messages, localised } = useContext(Context);
  return useMemo(() => ({
    locale, ...createTranslator(messages), ...formatters(locale),
    /** Adds the language of the visitor to an address of this website. */
    path: (href: string) => (localised ? localePath(locale, href) : href),
  }), [locale, messages, localised]);
}

/** Interface text inside components that are used by both server and browser code. */
export function T({ text, values }: { text: string; values?: Values }) {
  return useI18n().t(text, values);
}

/** next/link that keeps the visitor in the chosen language. */
export default function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const { path } = useI18n();
  return <NextLink {...props} href={typeof href === "string" ? path(href) : href} />;
}

/** A search or filter form that stays in the chosen language. */
export function Form({ action, ...props }: Omit<ComponentProps<"form">, "action"> & { action: string }) {
  const { path } = useI18n();
  return <form {...props} action={path(action)} />;
}

export function LabelledNav({ label, ...props }: ComponentProps<"nav"> & { label: string }) {
  return <nav {...props} aria-label={useI18n().t(label)} />;
}
