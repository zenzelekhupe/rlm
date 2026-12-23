import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Document } from "@/components/document";
import { I18nProvider } from "@/i18n/client";
import { isLocale, languageOf, languages, localePath } from "@/i18n/config";
import { getBrowserMessages, getI18n } from "@/i18n/server";
import { siteMetadata, siteViewport } from "@/lib/site-metadata";

export const viewport = siteViewport;

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  // Set by src/proxy.ts: the address of the page without its language.
  const path = (await headers()).get("x-path") ?? "/";
  return {
    ...siteMetadata,
    description: t("Municipal services, council, tenders, vacancies, notices and documents for the people of Rustenburg."),
    openGraph: { siteName: "Rustenburg Local Municipality", locale: languageOf(locale).openGraph, type: "website", images: ["/images/magaliesberg-mist.jpg"] },
    alternates: {
      canonical: localePath(locale, path),
      languages: { ...Object.fromEntries(languages.map((l) => [l.htmlLang, localePath(l.code, path)])), "x-default": localePath("en", path) },
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <Document lang={languageOf(locale).htmlLang}>
      <I18nProvider locale={locale} messages={await getBrowserMessages(locale)}>{children}</I18nProvider>
    </Document>
  );
}
