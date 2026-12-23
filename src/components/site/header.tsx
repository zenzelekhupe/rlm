import Image from "next/image";
import Link from "@/i18n/link";
import { Phone, Siren } from "lucide-react";
import { IS_OFFICIAL } from "@/lib/env";
import { telHref } from "@/lib/format";
import type { Settings } from "@/lib/content";
import { getI18n } from "@/i18n/server";
import { AccessibilityMenu } from "./accessibility-menu";
import { LanguageMenu } from "./language-menu";
import { MainNav } from "./main-nav";
import { SocialLinks } from "./social-links";

async function PreviewNotice() {
  const { t } = await getI18n();
  if (IS_OFFICIAL) return null;
  return (
    <div className="bg-gold-400 text-navy-950">
      <p className="wrap py-1.5 text-center text-sm font-medium leading-snug">
        {t("Development preview, not the official municipal website. Reports sent here do not reach the municipality.")}{" "}
        <a href="https://www.rustenburg.gov.za" className="font-semibold underline underline-offset-2">{t("Go to rustenburg.gov.za")}</a>
      </p>
    </div>
  );
}

export async function SiteHeader({ settings }: { settings: Settings }) {
  const { t, locale } = await getI18n();
  return (
    <>
      <a href="#main" className="absolute left-4 top-2 z-[60] -translate-y-20 bg-gold-400 px-4 py-3 font-semibold text-navy-950 focus:translate-y-0">{t("Skip to main content")}</a>
      <PreviewNotice />
      <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_var(--color-line)] nav:relative">
        <div className="hidden h-11 bg-navy-950 text-sm text-white nav:block">
          <div className="wrap flex h-full items-center justify-between gap-4 whitespace-nowrap pl-[calc(clamp(1.25rem,4vw,3rem)+15rem)]">
            <div className="flex items-center gap-7">
              <a href={telHref(settings.switchboard)} className="flex items-center gap-2 hover:text-gold-400"><Phone aria-hidden className="size-4 text-gold-400" />{t("Switchboard")} <span className="tabular font-semibold">{settings.switchboard}</span></a>
              <a href={telHref(settings.emergency_fire)} className="flex items-center gap-2 hover:text-gold-400"><Siren aria-hidden className="size-4 text-gold-400" />{t("Fire and emergency")} <span className="tabular font-semibold">{settings.emergency_fire}</span></a>
              <Link href="/contact#emergency" className={`${locale === "en" ? "max-[86rem]:hidden " : "max-[100rem]:hidden "}underline decoration-white/40 underline-offset-4 hover:decoration-gold-400`}>{t("All emergency numbers")}</Link>
            </div>
            <div className="flex items-center gap-2">
              <SocialLinks settings={settings} />
              <AccessibilityMenu />
              <LanguageMenu id="language-desktop" />
            </div>
          </div>
        </div>
        <div className="wrap relative flex h-[4.5rem] items-stretch">
          <Link href="/" className="flex shrink-0 items-center bg-white nav:absolute nav:bottom-0 nav:h-[7.25rem] nav:w-56 nav:justify-center">
            <Image src="/images/logo.png" alt={t("Rustenburg Local Municipality home")} width={618} height={259} priority className="h-[3.6rem] w-auto nav:h-[5.6rem]" sizes="(min-width: 77.5rem) 214px, 138px" />
          </Link>
          <MainNav settings={settings} />
        </div>
      </header>
    </>
  );
}
