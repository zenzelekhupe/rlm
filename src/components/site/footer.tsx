import Image from "next/image";
import Link from "@/i18n/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { telHref } from "@/lib/format";
import { type Settings } from "@/lib/content";
import { getSections } from "@/i18n/content";
import { Arc } from "@/components/ui";
import { msg } from "@/i18n/translate";
import { getI18n } from "@/i18n/server";
import { SocialLinks } from "./social-links";
import { whatsappMark } from "./whatsapp-mark";

/** The web designer. Kept apart from the municipality's own contact details. */
const designer = { name: "Top Service", url: "https://www.topss.co.za/", phone: "082 087 3938", whatsapp: "https://wa.me/27820873938" };

const columns = [
  { title: msg("Quick links"), links: [[msg("About us"), "/about"], [msg("Leadership"), "/about/leadership"], [msg("Council"), "/about/council"], [msg("Departments"), "/departments"], [msg("Tourism"), "/tourism"], [msg("Contact directory"), "/contact/directory"]] },
  { title: msg("Public services"), links: [[msg("Pay your account"), "/pay-account"], [msg("Customer care"), "/customer-care"], [msg("Report a problem"), "/customer-care/report"], [msg("Municipal services"), "/services"], [msg("Tenders"), "/tenders"], [msg("Vacancies"), "/vacancies"], [msg("Libraries"), "/libraries"]] },
  { title: msg("Resources"), links: [[msg("Municipal documents"), "/documents"], [msg("Annual reports"), "/documents?category=annual_report"], [msg("Budgets"), "/budgets-and-reports"], [msg("Integrated Development Plan"), "/idp"], [msg("Policies"), "/documents?category=policy"], [msg("By-laws"), "/documents?category=by_law"]] },
];

export async function SiteFooter({ settings }: { settings: Settings }) {
  const { t, rich } = await getI18n();
  const vision = (await getSections("strategy"))[0]?.body;
  return (
    <footer className="relative mt-24 bg-navy-950 text-white">
      <div className="absolute inset-x-0 top-0 h-[clamp(2rem,5vw,5.5rem)] rotate-180"><Arc /></div>
      <div className="wrap pb-10 pt-24 md:pt-36">
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.15fr]">
          <div>
            <div className="inline-block bg-white p-3"><Image src="/images/logo.png" alt={t("Rustenburg Local Municipality")} width={618} height={259} className="h-[4.75rem] w-auto" sizes="200px" /></div>
            {vision ? <p className="mt-6 max-w-sm font-serif text-lg leading-relaxed text-navy-100">{vision}</p> : null}
            <SocialLinks settings={settings} className="-ml-2 mt-4" />
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={t(c.title)}>
              <h2 className="border-b-2 border-gold-500 pb-3 text-lg font-semibold">{t(c.title)}</h2>
              <ul className="mt-3">{c.links.map(([label, href]) => <li key={href}><Link href={href} className="block py-1.5 text-navy-100 decoration-gold-400 underline-offset-4 hover:text-white hover:underline">{t(label)}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <address className="mt-14 grid gap-6 border-y border-white/20 py-7 not-italic md:grid-cols-[1.7fr_1fr_1fr]">
          <p className="flex gap-3"><MapPin aria-hidden className="mt-1 size-5 shrink-0 text-gold-400" /><span>{settings.address}<br /><span className="text-navy-200">{settings.postal_address}</span></span></p>
          <p className="flex gap-3"><Phone aria-hidden className="mt-1 size-5 shrink-0 text-gold-400" /><span><a href={telHref(settings.switchboard)} className="tabular font-semibold hover:underline">{settings.switchboard}</a><br /><span className="text-navy-200">{t("Option 2 for customer care, 3 for emergencies")}</span></span></p>
          <p className="flex gap-3"><Mail aria-hidden className="mt-1 size-5 shrink-0 text-gold-400" /><span><Link href="/contact" className="font-semibold hover:underline">{t("Send a message")}</Link><br /><span className="text-navy-200">{t("Department contacts and enquiry form")}</span></span></p>
        </address>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-6 text-sm text-navy-200">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p>© {new Date().getFullYear()} Rustenburg Local Municipality</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {[[msg("Privacy policy"), "/privacy-and-paia"], [msg("PAIA"), "/privacy-and-paia#paia"], [msg("Accessibility"), "/accessibility"], [msg("Image credits"), "/image-credits"], [msg("Staff sign in"), "/admin"]].map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white hover:underline">{t(l)}</Link></li>)}
            </ul>
          </div>
          {/* The number shows only while the credit is hovered or has keyboard focus. It is part of the WhatsApp link. */}
          <div className="group relative flex items-center gap-1">
            <p>{rich("Design by <a>{name}</a>", { a: (x) => <a href={designer.url} target="_blank" rel="noopener" className="inline-block py-1 font-semibold text-white hover:underline">{x}<span className="sr-only">{" "}{t("(opens in a new tab)")}</span></a> }, { name: designer.name })}</p>
            <a href={designer.whatsapp} target="_blank" rel="noopener" className="grid size-7 place-items-center hover:text-white">
              <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-current"><path d={whatsappMark} /></svg>
              <span className="sr-only">{t("Chat with {name} on WhatsApp", { name: designer.name })} {t("(opens in a new tab)")}</span>
              <span className="tabular absolute left-0 top-full hidden whitespace-nowrap py-1 text-white hover:underline group-hover:block group-has-[:focus-visible]:block">WhatsApp {designer.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
