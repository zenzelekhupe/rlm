import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { telHref } from "@/lib/format";
import { getSections, type Settings } from "@/lib/content";
import { Arc } from "@/components/ui";
import { SocialLinks } from "./social-links";

const columns = [
  { title: "Quick links", links: [["About us", "/about"], ["Leadership", "/about/leadership"], ["Council", "/about/council"], ["Departments", "/departments"], ["Tourism", "/tourism"], ["Contact directory", "/contact/directory"]] },
  { title: "Public services", links: [["Customer care", "/customer-care"], ["Report a problem", "/customer-care/report"], ["Municipal services", "/services"], ["Tenders", "/tenders"], ["Vacancies", "/vacancies"], ["Libraries", "/libraries"]] },
  { title: "Resources", links: [["Municipal documents", "/documents"], ["Annual reports", "/documents?category=annual_report"], ["Budgets", "/budgets-and-reports"], ["Integrated Development Plan", "/idp"], ["Policies", "/documents?category=policy"], ["By-laws", "/documents?category=by_law"]] },
];

export async function SiteFooter({ settings }: { settings: Settings }) {
  const vision = (await getSections("strategy"))[0]?.body;
  return (
    <footer className="relative mt-24 bg-navy-950 text-white">
      <div className="absolute inset-x-0 top-0 h-[clamp(2rem,5vw,5.5rem)] rotate-180"><Arc /></div>
      <div className="wrap pb-8 pt-24 md:pt-36">
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.15fr]">
          <div>
            <div className="inline-block bg-white p-3"><Image src="/images/logo.png" alt="Rustenburg Local Municipality" width={618} height={259} className="h-[4.75rem] w-auto" sizes="200px" /></div>
            {vision ? <p className="mt-6 max-w-sm font-serif text-lg leading-relaxed text-navy-100">{vision}</p> : null}
            <SocialLinks settings={settings} className="-ml-2 mt-4" />
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="border-b-2 border-gold-500 pb-3 text-lg font-semibold">{c.title}</h2>
              <ul className="mt-3">{c.links.map(([label, href]) => <li key={href}><Link href={href} className="block py-1.5 text-navy-100 decoration-gold-400 underline-offset-4 hover:text-white hover:underline">{label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <address className="mt-14 grid gap-6 border-y border-white/20 py-7 not-italic md:grid-cols-[1.7fr_1fr_1fr]">
          <p className="flex gap-3"><MapPin aria-hidden className="mt-1 size-5 shrink-0 text-gold-400" /><span>{settings.address}<br /><span className="text-navy-200">{settings.postal_address}</span></span></p>
          <p className="flex gap-3"><Phone aria-hidden className="mt-1 size-5 shrink-0 text-gold-400" /><span><a href={telHref(settings.switchboard)} className="tabular font-semibold hover:underline">{settings.switchboard}</a><br /><span className="text-navy-200">Option 2 for customer care, 3 for emergencies</span></span></p>
          <p className="flex gap-3"><Mail aria-hidden className="mt-1 size-5 shrink-0 text-gold-400" /><span><Link href="/contact" className="font-semibold hover:underline">Send a message</Link><br /><span className="text-navy-200">Department contacts and enquiry form</span></span></p>
        </address>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 pt-6 text-sm text-navy-200">
          <p>© {new Date().getFullYear()} Rustenburg Local Municipality</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[["Privacy policy", "/privacy-and-paia"], ["PAIA", "/privacy-and-paia#paia"], ["Accessibility", "/accessibility"], ["Image credits", "/image-credits"], ["Staff sign in", "/admin"]].map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white hover:underline">{l}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
